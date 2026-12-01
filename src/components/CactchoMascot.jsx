import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Alignment,
  Fit,
  Layout,
  RuntimeLoader,
  useRive,
  useStateMachineInput,
} from '@rive-app/react-canvas';
import wasmUrl from '@rive-app/canvas/rive.wasm?url';
import wasmFallbackUrl from '@rive-app/canvas/rive_fallback.wasm?url';
// Same-version WASM assets are bundled locally by Vite, not fetched from a CDN.
RuntimeLoader.setWasmUrl(wasmUrl);
RuntimeLoader.setWasmFallbackUrl(wasmFallbackUrl);
import { formatCurrency } from '../utils/currency';
import { STORE } from '../config/store';
import { categories } from '../data/menu';
import { recommendByBudget, surpriseProduct, coordinatesLink, copyText } from '../utils/customerExperience';
import { buildWhatsAppMessage } from '../utils/whatsapp';
import OrderImage from './OrderImage';
import { addedPhrase, choosePhrase, festiveMessage, firstName, greetingPhrases, makeLastOrder, prepareRepeatOrder, suggestCompanions, companionPhrase, mascotPresence } from '../utils/cactcho';
import { emptyCustomer, normalizeCustomer, itemUnitTotal, orderSubtotal, deliveryAddress, validateAddress, validateChange, validateOrder } from '../utils/checkout';
import {
  hasMobileGreeting, markMobileGreeting,
  clearCactchoSession,
  loadCactchoSession,
  saveCactchoSession,
  hasVisited, markVisited, loadLastOrder, saveLastOrder, forgetLastOrder,
} from '../utils/storage';

const RIVE_FILE = '/rive/cactcho.riv';
const ARTBOARD = 'Cactcho';
const STATE_MACHINE = 'CactchoController';

const RESTORABLE_STEPS = new Set([
  'summary',
  'name',
  'fulfillment',
  'address',
  'payment',
  'change',
  'note',
  'review',
  'success',
  'sentConfirm',
]);


const THINKING_STEPS = new Set([
  'name',
  'fulfillment',
  'address',
  'payment',
  'change',
  'note',
  'review',
]);

const CATEGORY_ICONS = { hamburgueres: '🍔', 'cachorro-quente': '🌭', bebidas: '🥤', pasteis: '🥟', cuscuz: '🌽', tapiocas: '🫓', 'tapiocas-doces': '🍫', batatas: '🍟' };

const PROGRESS_STEPS = ['Pedido', 'Dados', 'Entrega', 'Pagamento', 'Revisão'];

function getBahiaGreeting() {
  const hour = Number(
    new Intl.DateTimeFormat('pt-BR', {
      timeZone: 'America/Bahia',
      hour: '2-digit',
      hourCycle: 'h23',
    }).format(new Date()),
  );

  if (hour >= 5 && hour < 12) return 'Bom dia!';
  if (hour >= 12 && hour < 18) return 'Boa tarde!';
  return 'Boa noite!';
}

function getProgressIndex(step) {
  if (step === 'summary') return 0;
  if (step === 'name') return 1;
  if (['fulfillment', 'address'].includes(step)) return 2;
  if (['payment', 'change', 'note'].includes(step)) return 3;
  if (['review', 'success', 'sentConfirm'].includes(step)) return 4;
  return -1;
}

function sanitizeChangeValue(value) {
  return value.replace(',', '.').replace(/[^\d.]/g, '');
}

export default function CactchoMascot({
  event,
  orderCode = '',
  skipInitialGreeting = false,
  onOpenPrivacy,
  mobile = false,
  online = true,
  productModalOpen = false,
  cart = [],
  customer,
  onSaveCustomer,
  onSendOrder,
  onChangeQuantity,
  onRemoveItem,
  onEditItem,
  onClearOrder,
  onSelectCategory,
  onCustomize,
  onRepeatOrder,
  onAddCompanions,
}) {
  const initialSession = useMemo(() => loadCactchoSession(), []);
  const restoredCustomer = normalizeCustomer({ ...(customer || {}), ...(initialSession?.customer || {}) });
  let initialRestorableStep = cart.length && RESTORABLE_STEPS.has(initialSession?.step) ? initialSession.step : null;
  // Rascunhos de versões anteriores ainda não têm o tipo de recebimento.
  if (initialRestorableStep && ['payment', 'change', 'note', 'review', 'success'].includes(initialRestorableStep)) {
    if (!restoredCustomer.name) initialRestorableStep = 'name';
    else if (!restoredCustomer.fulfillment) initialRestorableStep = 'fulfillment';
    else if (restoredCustomer.fulfillment === 'delivery' && validateAddress(restoredCustomer)) initialRestorableStep = 'address';
  }

  const [loadFailed, setLoadFailed] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [scrolled, setScrolled] = useState(() => window.scrollY > 420);
  const [bubbleOpen, setBubbleOpen] = useState(false);
  const [bubbleStep, setBubbleStep] = useState(initialRestorableStep || 'greeting');
  const [greeting, setGreeting] = useState(() => getBahiaGreeting());
  const [addedProductName, setAddedProductName] = useState('');
  const [addedTitle, setAddedTitle] = useState('Boa escolha!');
  const [greetingCopy, setGreetingCopy] = useState(() => choosePhrase(greetingPhrases));
  const [returning] = useState(() => hasVisited());
  const [lastOrder, setLastOrder] = useState(() => loadLastOrder());
  const [completed, setCompleted] = useState(null);
  const [historyNotice, setHistoryNotice] = useState('');
  const [reaction, setReaction] = useState(0);
  const [recommendations, setRecommendations] = useState([]);
  const [selectedCompanions, setSelectedCompanions] = useState([]);
  const companionTotal = recommendations.reduce((total, product) => total + (selectedCompanions.includes(product.id) ? product.price : 0), 0);
  const [budget, setBudget] = useState('20');
  const [surprise, setSurprise] = useState(null);
  const [locationNotice, setLocationNotice] = useState('');
  const [locationPending, setLocationPending] = useState(false);
  const locationToken = useRef(0);
  const [copyNotice, setCopyNotice] = useState('');
  const [manualOrder, setManualOrder] = useState('');
  const copyToken = useRef(0);
  const budgetProducts = useMemo(() => recommendByBudget(Number(budget.replace(',', '.'))), [budget]);

  const festive = festiveMessage();
  const repeatPreview = useMemo(() => prepareRepeatOrder(lastOrder), [lastOrder]);
  const returningName = firstName(lastOrder?.firstName);
  const suggestedRef = useRef(Boolean(orderCode && initialSession?.suggestedFor === orderCode));
  const completedRef = useRef(false);
  const reactionCountRef = useRef(0);
  const [formError, setFormError] = useState('');
  const [summaryMessage, setSummaryMessage] = useState('');

  const [guidedCustomer, setGuidedCustomer] = useState(() => restoredCustomer);

  const cartTotal = useMemo(
    () => orderSubtotal(cart),
    [cart],
  );

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart],
  );

  const progressIndex = getProgressIndex(bubbleStep);
  const compact = scrolled && !bubbleOpen;
  const presence = mascotPresence(bubbleStep, { mobile, open: bubbleOpen, obscured: productModalOpen });

  const greetedRef = useRef(false);
  const greetingHandledRef = useRef(false);
  const automaticGreetingRef = useRef(false);
  const autoCloseRef = useRef(null);
  const bubbleRef = useRef(null);
  const mascotButtonRef = useRef(null);
  const contentRef = useRef(null);
  const resumeStepRef = useRef(initialRestorableStep);
  const lastEventIdRef = useRef(null);

  useEffect(() => { if (!skipInitialGreeting) markVisited(); }, [skipInitialGreeting]);
  useEffect(() => { if (!bubbleOpen || bubbleStep !== 'address') { locationToken.current++; setLocationPending(false); } }, [bubbleOpen,bubbleStep]);
  useEffect(() => () => { locationToken.current++; copyToken.current++; }, []);
  useEffect(() => { if (!bubbleOpen || bubbleStep !== 'success') copyToken.current++; }, [bubbleOpen,bubbleStep]);

  useEffect(() => {
    if (!cart.length) suggestedRef.current = false;
  }, [cart.length]);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const syncPreference = () => setReducedMotion(media.matches);

    syncPreference();
    media.addEventListener?.('change', syncPreference);

    return () => media.removeEventListener?.('change', syncPreference);
  }, []);

  useEffect(() => {
    let frame = null;

    const handleScroll = () => {
      if (frame) return;

      frame = window.requestAnimationFrame(() => {
        setScrolled(window.scrollY > 420);
        frame = null;
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    if (!cart.length) {
      resumeStepRef.current = null;
      clearCactchoSession();
      return;
    }

    // Se recarregar durante a oferta, retoma o resumo sem repetir a sugestão.
    const step = bubbleStep === 'companion' ? 'summary' : bubbleStep;
    if (!RESTORABLE_STEPS.has(step)) return;

    resumeStepRef.current = step;
    saveCactchoSession({
      step,
      customer: guidedCustomer,
      suggestedFor: suggestedRef.current ? orderCode : '',
      updatedAt: Date.now(),
    });
  }, [bubbleStep, guidedCustomer, cart.length, orderCode]);

  const { rive, RiveComponent } = useRive({
    src: RIVE_FILE,
    artboard: ARTBOARD,
    stateMachines: STATE_MACHINE,
    autoplay: !reducedMotion,
    layout: new Layout({
      fit: Fit.Contain,
      alignment: Alignment.BottomCenter,
    }),
    onLoadError: () => setLoadFailed(true),
  });

  const waveTrigger = useStateMachineInput(rive, STATE_MACHINE, 'trigger_wave');
  const happyTrigger = useStateMachineInput(rive, STATE_MACHINE, 'trigger_happy');
  const pointTrigger = useStateMachineInput(rive, STATE_MACHINE, 'trigger_point');
  const successTrigger = useStateMachineInput(rive, STATE_MACHINE, 'trigger_success');
  const talkInput = useStateMachineInput(rive, STATE_MACHINE, 'is_talking');
  const thinkingInput = useStateMachineInput(rive, STATE_MACHINE, 'is_thinking');
  const closedInput = useStateMachineInput(rive, STATE_MACHINE, 'is_closed');
  const cartCountInput = useStateMachineInput(rive, STATE_MACHINE, 'cart_count');

  useEffect(() => {
    if (!rive) return;

    if (reducedMotion) {
      rive.pause();
    } else {
      rive.play(STATE_MACHINE);
    }
  }, [rive, reducedMotion]);

  useEffect(() => {
    if (cartCountInput) cartCountInput.value = cartCount;
  }, [cartCountInput, cartCount]);

  useEffect(() => {
    if (closedInput) closedInput.value = false;
  }, [closedInput]);

  useEffect(() => {
    const thinking = bubbleOpen && THINKING_STEPS.has(bubbleStep);

    // A animação de boca (`is_talking`) foi desativada por decisão visual.
    // O balão continua sendo a fala do Cactchô.
    if (talkInput) talkInput.value = false;
    if (thinkingInput) thinkingInput.value = thinking;

    return () => {
      if (talkInput) talkInput.value = false;
      if (thinkingInput) thinkingInput.value = false;
    };
  }, [bubbleOpen, bubbleStep, talkInput, thinkingInput]);

  useEffect(() => {
    if (!waveTrigger || reducedMotion || greetedRef.current) return;
    if (mobile && (!bubbleOpen || bubbleStep !== 'greeting' || productModalOpen)) return;

    const timer = window.setTimeout(() => {
      waveTrigger.fire();
      greetedRef.current = true;
    }, 700);

    return () => window.clearTimeout(timer);
  }, [waveTrigger, reducedMotion, mobile, bubbleOpen, bubbleStep, productModalOpen]);

  useEffect(() => {
    // A saudação é igual em todos os tamanhos de tela. Aguarde a
    // personalização fechar e nunca substitua uma interação já iniciada.
    if (skipInitialGreeting || productModalOpen || greetingHandledRef.current) return undefined;
    // Restaurar um checkout em andamento tem prioridade sobre a saudação.
    if (mobile && !initialRestorableStep && hasMobileGreeting()) {
      greetingHandledRef.current = true;
      return undefined;
    }
    const timer = window.setTimeout(() => {
      if (lastEventIdRef.current || greetingHandledRef.current) return;
      greetingHandledRef.current = true;
      setGreeting(getBahiaGreeting());
      const step = initialRestorableStep && cart.length ? initialRestorableStep : 'greeting';
      automaticGreetingRef.current = step === 'greeting';
      if (mobile) markMobileGreeting();
      setBubbleStep(step);
      setBubbleOpen(true);
    }, reducedMotion ? 350 : 1250);

    return () => window.clearTimeout(timer);
  }, [productModalOpen, reducedMotion, initialRestorableStep, cart.length, skipInitialGreeting, mobile]);

  useEffect(() => {
    if (!bubbleOpen || bubbleStep !== 'greeting' || (mobile && !automaticGreetingRef.current)) return undefined;

    window.clearTimeout(autoCloseRef.current);
    autoCloseRef.current = window.setTimeout(() => {
      setBubbleOpen(false);
    }, returning || festive ? 15000 : 11000);

    return () => window.clearTimeout(autoCloseRef.current);
  }, [bubbleOpen, bubbleStep, returning, festive, mobile]);

  // Só a recepção automática se recolhe ao começar a navegar. Não interromper
  // formulários, sugestões ou ajuda aberta explicitamente pelo cliente.
  useEffect(() => {
    if (!mobile || !bubbleOpen || bubbleStep !== 'greeting' || productModalOpen || !automaticGreetingRef.current) return;
    const startY = window.scrollY;
    const dismiss = () => {
      if (!automaticGreetingRef.current) return;
      automaticGreetingRef.current = false;
      window.clearTimeout(autoCloseRef.current);
      setBubbleOpen(false);
    };
    const handlePageScroll = () => { if (Math.abs(window.scrollY - startY) > 72) dismiss(); };
    const handleOutsidePointer = event => {
      if (!bubbleRef.current?.contains(event.target) && !mascotButtonRef.current?.contains(event.target)) dismiss();
    };
    window.addEventListener('scroll', handlePageScroll, { passive: true });
    document.addEventListener('pointerdown', handleOutsidePointer, true);
    return () => {
      window.removeEventListener('scroll', handlePageScroll);
      document.removeEventListener('pointerdown', handleOutsidePointer, true);
    };
  }, [mobile, bubbleOpen, bubbleStep, productModalOpen]);

  const keepGreetingOpen = () => {
    if (!mobile || bubbleStep !== 'greeting') return;
    automaticGreetingRef.current = false;
    window.clearTimeout(autoCloseRef.current);
  };

  useEffect(() => {
    if (!event || event.id === lastEventIdRef.current) return;
    lastEventIdRef.current = event.id;
    markVisited();
    greetingHandledRef.current = true;
    automaticGreetingRef.current = false;
    if (mobile) markMobileGreeting();

    window.clearTimeout(autoCloseRef.current);
    setFormError('');

    if (event.type === 'item-added') {
      setAddedProductName(event.productName || 'Seu item');
      setAddedTitle(previous => addedPhrase(event.productId, previous));
      completedRef.current = false;
      setSummaryMessage('');
      setBubbleStep('added');
      setBubbleOpen(true);

      if (!reducedMotion && happyTrigger) {
        happyTrigger.fire();
      }
      return;
    }

    if (event.type === 'item-updated') {
      setSummaryMessage(`${event.productName || 'Item'} atualizado.`);
      setBubbleStep(cart.length ? 'summary' : 'empty');
      setBubbleOpen(true);
      return;
    }

    if (event.type === 'open-order') {
      setSummaryMessage('');
      setBubbleStep(cart.length ? (resumeStepRef.current === 'sentConfirm' ? 'sentConfirm' : 'summary') : 'empty');
      setBubbleOpen(true);

      if (cart.length && !reducedMotion && pointTrigger) {
        pointTrigger.fire();
      }
    }
  }, [
    event,
    cart.length,
    happyTrigger,
    pointTrigger,
    reducedMotion,
    mobile,
  ]);

  useEffect(() => {
    if (!bubbleOpen || bubbleStep !== 'summary' || cart.length) return;

    setSummaryMessage('');
    setBubbleStep('empty');
  }, [cart.length, bubbleOpen, bubbleStep]);

  useEffect(() => {
    if (!bubbleOpen || productModalOpen) return undefined;

    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        window.clearTimeout(autoCloseRef.current);
        setBubbleOpen(false);
        if (bubbleRef.current?.contains(document.activeElement)) mascotButtonRef.current?.focus({preventScroll:true});
      }
    };

    document.addEventListener('keydown', handleEscape);

    return () => document.removeEventListener('keydown', handleEscape);
  }, [bubbleOpen, productModalOpen]);

  useEffect(() => {
    if (!bubbleOpen || productModalOpen) return;
    if (contentRef.current) contentRef.current.scrollTop = 0;
    if (!mobile && ['name', 'address', 'change', 'note'].includes(bubbleStep)) return;
    // Automatic greeting must not steal keyboard focus or interrupt reading.
    if (bubbleStep === 'greeting') return;

    const frame = window.requestAnimationFrame(() => {
      bubbleRef.current?.focus({ preventScroll: true });
    });

    return () => window.cancelAnimationFrame(frame);
  }, [bubbleOpen, bubbleStep, mobile, productModalOpen]);

  const chooseOpenStep = () => {
    if (cart.length && resumeStepRef.current) {
      return resumeStepRef.current;
    }

    return cart.length ? 'summary' : 'greeting';
  };

  const openBubble = () => {
    markVisited();
    greetingHandledRef.current = true;
    automaticGreetingRef.current = false;
    if (mobile) markMobileGreeting();
    window.clearTimeout(autoCloseRef.current);
    setGreeting(getBahiaGreeting());
    setGreetingCopy(previous => choosePhrase(greetingPhrases, previous));
    setFormError('');
    setSummaryMessage('');
    setHistoryNotice('');

    const nextStep = chooseOpenStep();
    setBubbleStep(nextStep);
    setBubbleOpen(true);

    if (nextStep === 'summary' && !reducedMotion && pointTrigger) {
      pointTrigger.fire();
    }
  };

  const handleMascotTap = () => {
    // Tocar novamente anima sem interromper um checkout em andamento.
    if (!reducedMotion) {
      const triggers = [waveTrigger, happyTrigger, pointTrigger];
      triggers[reactionCountRef.current++ % triggers.length]?.fire();
      setReaction(current => current + 1);
    }
    if (!bubbleOpen) openBubble();
    else keepGreetingOpen();
  };

  const handleCategory = category => {
    closeBubble();
    onSelectCategory?.(category);
  };

  const openRepeat = () => {
    if (cart.length || !repeatPreview.cart.length) return;
    setHistoryNotice('');
    setBubbleStep('repeat');
  };

  const handleRepeat = () => {
    if (!onRepeatOrder?.(lastOrder)) {
      setHistoryNotice('Não foi possível repetir. Confira se o carrinho está vazio e tente novamente.');
      return;
    }
    completedRef.current = false;
    suggestedRef.current = false;
    resumeStepRef.current = null;
    setGuidedCustomer(emptyCustomer());
    setSummaryMessage('Itens do último pedido adicionados com os preços atuais. Confira antes de continuar.');
    setBubbleStep('summary');
    if (!reducedMotion) happyTrigger?.fire();
  };

  const handleForgetHistory = () => {
    if (!forgetLastOrder()) { setHistoryNotice('Não foi possível apagar o pedido salvo neste dispositivo.'); return; }
    setLastOrder(null);
    setHistoryNotice('Pedido salvo apagado deste dispositivo.');
    if (bubbleStep === 'repeat') setBubbleStep('greeting');
  };

  const handleSaveHistory = () => {
    if (!completed?.history) return;
    if (!saveLastOrder(completed.history)) { setHistoryNotice('Não foi possível salvar neste navegador.'); return; }
    setLastOrder(completed.history);
    setHistoryNotice('Último pedido salvo neste dispositivo!');
  };

  const closeBubble = () => {
    window.clearTimeout(autoCloseRef.current);
    setFormError('');
    if (bubbleRef.current?.contains(document.activeElement)) mascotButtonRef.current?.focus({preventScroll:true});
    setBubbleOpen(false);
  };

  const handleHelp = () => {
    window.clearTimeout(autoCloseRef.current);
    setBubbleStep('help');
  };

  const chooseRecommendation = product => { closeBubble(); onCustomize?.(product); };
  const handleSurprise = () => {
    setSurprise(previous => surpriseProduct(previous?.id));
    goToStep('surprise');
    if (!reducedMotion) happyTrigger?.fire();
  };
  const handleEmptyCart = () => {
    onClearOrder?.(); clearCactchoSession(); resumeStepRef.current = null;
    setGuidedCustomer(emptyCustomer()); setSummaryMessage(''); setManualOrder('');setCopyNotice('');
    setBubbleStep('empty'); setFormError('');
  };
  const handleLocate = () => {
    if (!window.isSecureContext || !navigator.geolocation) {
      setLocationNotice('Localização automática indisponível. Abra o site em HTTPS ou cole um link do Google Maps.'); return;
    }
    const token = ++locationToken.current;
    setLocationPending(true); setLocationNotice('Solicitando localização…');
    navigator.geolocation.getCurrentPosition(position => {
      if (token !== locationToken.current) return;
      setLocationPending(false);
      const link = coordinatesLink(position.coords.latitude, position.coords.longitude);
      if (!link) { setLocationNotice('Não foi possível obter coordenadas válidas. Cole um link do Google Maps.'); return; }
      updateGuidedCustomer('location', link);
      setLocationNotice('Localização adicionada. Confira se corresponde ao local de entrega.');
    }, () => {
      if (token !== locationToken.current) return;
      setLocationPending(false); setLocationNotice('Não conseguimos obter sua localização. Você pode continuar sem ela ou colar um link do Google Maps.');
    }, {enableHighAccuracy: true, timeout: 12000, maximumAge: 0});
  };
  const handleCopyOrder = async () => {
    const normalized = normalizeCustomer(guidedCustomer);
    const error = validateOrder(cart, normalized);
    if (error) { setFormError(error); return; }
    const message = buildWhatsAppMessage({cart, customer:normalized, orderCode});
    setManualOrder(''); setCopyNotice('');
    const token = ++copyToken.current;
    const copied = await copyText(message);
    if (token !== copyToken.current) return;
    if (copied) {
      setCopyNotice('Pedido copiado! Cole a mensagem no WhatsApp da loja e envie.');
      setBubbleStep('sentConfirm');
    } else {
      setManualOrder(message);setCopyNotice('Não foi possível copiar automaticamente. Selecione e copie a mensagem abaixo.');
    }
  };

  const handleContinue = () => {
    window.clearTimeout(autoCloseRef.current);
    setBubbleOpen(false);
  };

  const handleFinalize = () => {
    window.clearTimeout(autoCloseRef.current);

    if (!cart.length) {
      setBubbleStep('empty');
      setBubbleOpen(true);
      return;
    }

    setFormError('');
    setSummaryMessage('');
    setBubbleStep('summary');
    setBubbleOpen(true);

    if (!reducedMotion && pointTrigger) {
      pointTrigger.fire();
    }
  };

  const handleConfirmSummary = () => {
    if (!cart.length) {
      setBubbleStep('empty');
      return;
    }

    setFormError('');
    setSummaryMessage('');
    const suggestions = suggestedRef.current ? [] : suggestCompanions(cart);
    if (suggestions.length) {
      suggestedRef.current = true;
      setRecommendations(suggestions);
      setSelectedCompanions([]);
      setBubbleStep('companion');
      if (!reducedMotion) pointTrigger?.fire();
      return;
    }
    setBubbleStep('name');
  };

  const toggleCompanion = id => setSelectedCompanions(current => current.includes(id)
    ? current.filter(value => value !== id) : [...current, id]);

  const handleCompanion = () => {
    if (!selectedCompanions.length) return;
    const count = onAddCompanions?.(selectedCompanions, recommendations.map(p => p.id)) || 0;
    setSelectedCompanions([]);
    setRecommendations([]);
    goToStep(cart.length ? 'summary' : 'empty');
    setSummaryMessage(count ? `Eita! ${count === 1 ? 'Acompanhamento adicionado' : `${count} acompanhamentos adicionados`}. Confira seu pedido!` : 'Nenhum acompanhamento foi adicionado. Confira o pedido e continue.');
    if (count && !reducedMotion) happyTrigger?.fire();
  };

  const handleItemQuantity = (cartId, delta) => {
    onChangeQuantity?.(cartId, delta);
    setSummaryMessage('Quantidade atualizada.');
  };

  const handleItemRemove = (cartId) => {
    onRemoveItem?.(cartId);
    setSummaryMessage('Item removido do pedido.');
  };

  const handleItemEdit = (item) => {
    setBubbleOpen(false);
    setSummaryMessage('');
    onEditItem?.(item);
  };

  const updateGuidedCustomer = (field, value) => {
    setGuidedCustomer((current) => ({
      ...current,
      [field]: value,
    }));
    setFormError('');
  };

  const handleNameNext = () => {
    if (!guidedCustomer.name.trim()) {
      setFormError('Digite seu nome para continuar.');
      return;
    }

    setFormError('');
    setBubbleStep('fulfillment');
  };

  const goToStep = (step) => {
    setFormError('');
    setCopyNotice(''); setManualOrder('');
    setBubbleStep(step);
  };

  const handleFulfillment = (fulfillment) => {
    setGuidedCustomer((current) => fulfillment === 'pickup'
      ? { ...current, fulfillment, street: '', number: '', neighborhood: '', reference: '', location: '' }
      : { ...current, fulfillment });
    locationToken.current++;setLocationPending(false);setLocationNotice('');
    goToStep(fulfillment === 'delivery' ? 'address' : 'payment');
  };

  const handleAddressNext = () => {
    const error = validateAddress(guidedCustomer);
    if (error) { setFormError(error); return; }
    goToStep('payment');
  };

  const handlePaymentSelect = (payment) => {
    setGuidedCustomer((current) => ({
      ...current,
      payment,
      changeFor: payment === 'Dinheiro' ? current.changeFor : '',
    }));
    setFormError('');

    if (payment === 'Dinheiro') {
      setBubbleStep('change');
    } else {
      setBubbleStep('note');
    }
  };

  const handleNoChange = () => {
    updateGuidedCustomer('changeFor', '');
    setBubbleStep('note');
  };

  const handleChangeNext = () => {
    const error = validateChange(guidedCustomer.changeFor, cartTotal);
    if (error) { setFormError(error); return; }

    setBubbleStep('note');
  };

  const handleReview = () => {
    const normalized = normalizeCustomer(guidedCustomer);
    const error = validateOrder(cart, normalized);
    if (error) { setFormError(error); return; }

    setGuidedCustomer(normalized);
    onSaveCustomer?.(normalized);
    setFormError('');
    setBubbleStep('review');
  };

  const handleConfirmData = () => {
    const error = validateOrder(cart, normalizeCustomer(guidedCustomer));
    if (error) { setFormError(error); return; }
    onSaveCustomer?.(normalizeCustomer(guidedCustomer));
    setFormError('');
    setBubbleStep('success');

    if (!reducedMotion && successTrigger) {
      successTrigger.fire();
    }
  };

  const handleWhatsApp = (mode = 'text') => {
    if (!online) { setFormError('Sem conexão. Copie o pedido ou tente novamente quando a conexão voltar.'); return; }
    const result = onSendOrder?.(guidedCustomer, mode);

    if (result && !result.ok) {
      setFormError(result.message);
      return;
    }

    setFormError(''); setCopyNotice(mode === 'image' ? 'Cole a comanda na conversa da Cactus ou anexe a imagem salva. Envie e volte aqui para confirmar.' : ''); setManualOrder('');
    setBubbleStep('sentConfirm');
  };

  const handleSentYes = () => {
    if (completedRef.current || !cart.length) return;
    completedRef.current = true;
    const normalized = normalizeCustomer(guidedCustomer);
    setCompleted({ orderCode, name: firstName(normalized.name), fulfillment: normalized.fulfillment, history: makeLastOrder(cart, normalized.name) });
    setHistoryNotice('');
    clearCactchoSession();
    resumeStepRef.current = null;
    setGuidedCustomer(emptyCustomer());
    onClearOrder?.();
    setFormError('');
    setSummaryMessage(''); setCopyNotice('');setManualOrder('');
    setBubbleStep('done');

    if (!reducedMotion && successTrigger) {
      successTrigger.fire();
    }
  };

  const handleSentNo = () => {
    setFormError('');
    const error = validateOrder(cart, normalizeCustomer(guidedCustomer));
    setCopyNotice(''); setManualOrder('');
    setBubbleStep(error ? 'name' : 'success');
  };

  return (
    <div className="cactcho-presence" data-presence={presence}>
      {bubbleOpen && !productModalOpen && (
        <section
          ref={bubbleRef}
          id="cactcho-dialog"
          className={`cactcho-bubble cactcho-bubble--${bubbleStep}`}
          role="dialog"
          aria-modal="false"
          aria-labelledby="cactcho-dialog-title"
          tabIndex="-1"
          onPointerDownCapture={keepGreetingOpen}
          onFocusCapture={keepGreetingOpen}
        >
          <div className="cactcho-panel-header">
          <span>CACTCHÔ</span>
          <button
            className="cactcho-bubble-close"
            type="button"
            onClick={closeBubble}
            aria-label="Fechar atendimento do Cactchô"
          >
            ×
          </button>
          </div>
          <div className="cactcho-panel-content" ref={contentRef}>
          {progressIndex >= 0 && (
            <div className="cactcho-progress" aria-label="Progresso do atendimento">
              {PROGRESS_STEPS.map((label, index) => (
                <span
                  key={label}
                  className={[
                    index < progressIndex ? 'is-done' : '',
                    index === progressIndex ? 'is-active' : '',
                  ].filter(Boolean).join(' ')}
                  aria-current={index === progressIndex ? 'step' : undefined}
                >
                  <b>{index + 1}</b>
                  {label}
                </span>
              ))}
            </div>
          )}

          {bubbleStep === 'greeting' && (
            <>
              <span className="cactcho-bubble-name">CACTCHÔ</span>
              <strong id="cactcho-dialog-title" className="cactcho-bubble-greeting">
                {greeting}
              </strong>
              {returning && <p className="cactcho-welcome-back">Que bom ter você de volta{returningName ? `, ${returningName}` : ''}!</p>}
              <p>{greetingCopy} Delivery ou retirada, do seu jeito.</p>
              {festive && <p className="cactcho-festive" role="status">{festive}</p>}

              <div className="cactcho-bubble-actions">
                <button type="button" onClick={handleHelp}>Quero ajuda</button>
                <button className="is-secondary" type="button" onClick={closeBubble}>
                  Vou escolher
                </button>
              </div>
              {!cart.length && repeatPreview.cart.length > 0 && <div className="cactcho-bubble-actions"><button className="is-secondary" type="button" onClick={openRepeat}>Repetir último pedido</button></div>}
              {lastOrder && <button className="cactcho-history-link" type="button" onClick={handleForgetHistory}>Apagar pedido salvo</button>}
              {historyNotice && <p className="cactcho-inline-status" role="status">{historyNotice}</p>}
            </>
          )}

          {bubbleStep === 'help' && (
            <>
              <span className="cactcho-bubble-name">CACTCHÔ</span>
              <strong id="cactcho-dialog-title" className="cactcho-bubble-greeting">
                Tá com fome de quê?
              </strong>
              <p>Escolha uma categoria e eu te mostro as delícias!</p>
              <div className="cactcho-category-guide" role="group" aria-label="Categorias do cardápio">
                {categories.map(category => <button type="button" key={category.id} onClick={() => handleCategory(category.id)}><span aria-hidden="true">{CATEGORY_ICONS[category.id]}</span>{category.label}</button>)}
              </div>
              <p>Você também pode buscar pelo nome ou ingrediente e personalizar cada item.</p>
              <div className="cactcho-extra-actions" role="group" aria-label="Mais formas de escolher">
                <button type="button" onClick={()=>goToStep('budget')}>Sugestões por orçamento</button>
                <button type="button" onClick={handleSurprise}>Me surpreenda!</button>
                <button type="button" onClick={()=>goToStep('faq')}>Dúvidas frequentes</button>
              </div>

              <div className="cactcho-bubble-actions">
                <button type="button" onClick={closeBubble}>Entendi</button>
              </div>
            </>
          )}

          {bubbleStep === 'budget' && <>
            <span className="cactcho-bubble-name">CACTCHÔ</span>
            <strong id="cactcho-dialog-title" className="cactcho-bubble-greeting">Quanto quer gastar?</strong>
            <p>Vou procurar lanches e comidas até esse valor. Preço base por produto, sem adicionais nem frete.</p>
            <div className="cactcho-budget-options" role="group" aria-label="Orçamento por produto">
              {[10,20,30,50].map(value=><button key={value} type="button" aria-pressed={Number(budget.replace(',','.'))===value} onClick={()=>setBudget(String(value))}>Até R$ {value}</button>)}
            </div>
            <label className="cactcho-field">Outro valor (R$)<input inputMode="decimal" value={budget} maxLength={9} onChange={e=>setBudget(e.target.value.replace(/[^0-9,.]/g,''))}/></label>
            <p role="status">{budgetProducts.length ? 'Olha só o que encontrei!' : 'Nenhuma comida nessa faixa de preço. Experimente outro valor.'}</p>
            <div className="cactcho-recommendations">{budgetProducts.map(product=><button type="button" key={product.id} onClick={()=>chooseRecommendation(product)}><span>{product.name}<small>{categories.find(category=>category.id===product.category)?.label}</small></span><strong>{formatCurrency(product.price)}</strong></button>)}</div>
            <div className="cactcho-bubble-actions"><button className="is-secondary" type="button" onClick={()=>goToStep('help')}>Voltar</button></div>
          </>}
          {bubbleStep === 'surprise' && <>
            <span className="cactcho-bubble-name">CACTCHÔ</span>
            <strong id="cactcho-dialog-title" className="cactcho-bubble-greeting">Eita, olha essa sugestão!</strong>
            {surprise && <div className="cactcho-surprise-card"><strong>{surprise.name}</strong><small>{categories.find(category=>category.id===surprise.category)?.label}</small><p>{surprise.description}</p><b>{formatCurrency(surprise.price)}</b></div>}
            <p>É só uma sugestão. Nada entra no carrinho sem você confirmar.</p>
            <div className="cactcho-bubble-actions"><button type="button" onClick={()=>chooseRecommendation(surprise)} disabled={!surprise}>Quero experimentar</button><button className="is-secondary" type="button" onClick={handleSurprise}>Outra sugestão</button></div>
            <div className="cactcho-bubble-actions"><button className="is-secondary" type="button" onClick={()=>goToStep('help')}>Voltar</button></div>
          </>}
          {bubbleStep === 'faq' && <>
            <span className="cactcho-bubble-name">CACTCHÔ</span>
            <strong id="cactcho-dialog-title" className="cactcho-bubble-greeting">Tire suas dúvidas</strong>
            <div className="cactcho-faq">
              <details><summary>Como funciona o delivery?</summary><p>Escolha delivery, informe o endereço e, se desejar, compartilhe sua localização. A loja confirma o frete e a disponibilidade no WhatsApp.</p></details>
              <details><summary>Qual o horário?</summary><p>Todos os dias, a partir das {STORE.openHour}h. O atendimento e o encerramento são confirmados pela loja.</p></details>
              <details><summary>Quais as formas de pagamento?</summary><p>Pix, cartão e dinheiro. Para dinheiro, informe se precisa de troco. No delivery, o troco depende do frete.</p></details>
              <details><summary>Onde fica a Cactus Burguer?</summary><p>{STORE.address}.</p><a className="cactcho-map-link" href={STORE.mapsUrl} target="_blank" rel="noopener noreferrer">Ver fachada no Google Maps ↗</a> <a className="cactcho-map-link store-directions-link" href={STORE.directionsUrl} target="_blank" rel="noopener noreferrer" title="Rota até o ponto aproximado na via; confira a fachada">Como chegar ↗</a></details>
              <details><summary>Meu pedido já foi aceito?</summary><p>O código identifica sua solicitação. Só a equipe da Cactus pode confirmar o pedido e a previsão pelo WhatsApp.</p></details>
              <details><summary>Como apago meus dados?</summary><p>Use a opção de privacidade para limpar carrinho, favoritos, rascunho e histórico deste navegador.</p><button type="button" onClick={()=>{closeBubble();onOpenPrivacy?.();}}>Privacidade e dados salvos</button></details>
            </div>
            <div className="cactcho-bubble-actions"><button className="is-secondary" type="button" onClick={()=>goToStep('help')}>Voltar</button></div>
          </>}
          {bubbleStep === 'clear-cart' && <>
            <strong id="cactcho-dialog-title" className="cactcho-bubble-greeting">Esvaziar seu pedido?</strong>
            <p>Todos os itens e os dados do rascunho serão removidos. Seus favoritos e o último pedido salvo serão mantidos.</p>
            <div className="cactcho-bubble-actions"><button className="is-secondary" type="button" onClick={()=>goToStep('summary')}>Manter pedido</button><button type="button" className="danger-action" onClick={handleEmptyCart}>Esvaziar carrinho</button></div>
          </>}

          {bubbleStep === 'added' && (
            <>
              <span className="cactcho-bubble-name">CACTCHÔ</span>
              <strong id="cactcho-dialog-title" className="cactcho-bubble-greeting">
                {addedTitle}
              </strong>
              <p><strong>{addedProductName}</strong> já está no seu pedido.</p>


              <div className="cactcho-bubble-actions cactcho-bubble-actions--checkout">
                <button className="is-secondary" type="button" onClick={handleContinue}>
                  Continuar escolhendo
                </button>
                <button type="button" onClick={handleFinalize}>Finalizar</button>
              </div>
            </>
          )}

          {bubbleStep === 'empty' && (
            <>
              <span className="cactcho-bubble-name">CACTCHÔ</span>
              <strong id="cactcho-dialog-title" className="cactcho-bubble-greeting">
                Oxe, seu pedido está vazio!
              </strong>
              <p>Escolha algo no cardápio e eu cuido do restante com você.</p>

              <div className="cactcho-bubble-actions">
                <button type="button" onClick={handleHelp}>Quero ajuda</button>
                <button type="button" className="is-secondary" onClick={closeBubble}>Vou escolher</button>
              </div>
              {repeatPreview.cart.length > 0 && <div className="cactcho-bubble-actions"><button type="button" className="is-secondary" onClick={openRepeat}>Repetir último pedido</button></div>}
            </>
          )}

          {bubbleStep === 'companion' && (
            <>
              <span className="cactcho-bubble-name">CACTCHÔ</span>
              <strong id="cactcho-dialog-title" className="cactcho-bubble-greeting">Bora caprichar nesse pedido?</strong>
              <p>{companionPhrase(cart)}</p>
              <p className="cactcho-companion-hint">Marque só o que quiser. Uma unidade de cada, sem adicionais. Você pode editar no carrinho.</p>
              <div className="cactcho-companion-options" role="group" aria-label="Acompanhamentos sugeridos">
                {recommendations.map(product => (
                  <label className={`cactcho-companion-option${selectedCompanions.includes(product.id) ? ' is-selected' : ''}`} key={product.id}>
                    <input type="checkbox" checked={selectedCompanions.includes(product.id)} onChange={() => toggleCompanion(product.id)} />
                    <span className="cactcho-companion-icon" aria-hidden="true">{CATEGORY_ICONS[product.category]}</span>
                    <span className="cactcho-companion-name">{product.name}</span>
                    <b>{formatCurrency(product.price)}</b>
                  </label>
                ))}
              </div>
              <div className="cactcho-summary-total cactcho-companion-total" aria-live="polite" aria-atomic="true">
                <span>Valor adicional</span><strong>{formatCurrency(companionTotal)}</strong>
              </div>
              <div className="cactcho-bubble-actions cactcho-bubble-actions--checkout">
                <button className="is-secondary" type="button" onClick={() => { setSelectedCompanions([]); goToStep('name'); }}>Agora não</button>
                <button type="button" disabled={!selectedCompanions.length} onClick={handleCompanion}>Adicionar selecionados{selectedCompanions.length ? ` (${selectedCompanions.length})` : ''}</button>
              </div>
            </>
          )}

          {bubbleStep === 'repeat' && (
            <>
              <span className="cactcho-bubble-name">CACTCHÔ</span>
              <strong id="cactcho-dialog-title" className="cactcho-bubble-greeting">Bora repetir?</strong>
              <p>Confira os itens do pedido salvo, com os preços de hoje. Endereço, pagamento e observações precisam ser informados novamente.</p>
              {(repeatPreview.omitted > 0 || repeatPreview.adjusted) && <p className="cactcho-delivery-notice">Alguns itens ou opções do pedido anterior mudaram. Confira o cardápio e as personalizações antes de enviar.</p>}
              <div className="cactcho-order-summary">
                {repeatPreview.cart.map(item => <article className="cactcho-summary-item" key={item.cartId}>
                  <div className="cactcho-summary-title-row"><strong>{item.quantity}× {item.name}</strong><span>{formatCurrency(itemUnitTotal(item) * item.quantity)}</span></div>
                  {item.removedIngredients.length > 0 && <small>Sem: {item.removedIngredients.join(', ')}</small>}
                  {item.additions.length > 0 && <small>+ {item.additions.map(a => a.name).join(', ')}</small>}
                </article>)}
              </div>
              <div className="cactcho-summary-total"><span>Subtotal atual</span><strong>{formatCurrency(orderSubtotal(repeatPreview.cart))}</strong></div>
              {historyNotice && <p className="cactcho-inline-status" role="status">{historyNotice}</p>}
              <div className="cactcho-bubble-actions cactcho-bubble-actions--checkout">
                <button className="is-secondary" type="button" onClick={() => goToStep('greeting')}>Voltar</button>
                <button type="button" disabled={!!cart.length || !repeatPreview.cart.length} onClick={handleRepeat}>Repetir itens</button>
              </div>
              <button className="cactcho-history-link" type="button" onClick={handleForgetHistory}>Apagar pedido salvo</button>
            </>
          )}

          {bubbleStep === 'summary' && (
            <>
              <span className="cactcho-bubble-name">CACTCHÔ</span>
              <strong id="cactcho-dialog-title" className="cactcho-bubble-greeting">
                Seu pedido
              </strong>
              <p>Você pode ajustar tudo por aqui antes de finalizar.</p>


              {summaryMessage && (
                <p className="cactcho-inline-status" role="status">{summaryMessage}</p>
              )}

              <div className="cactcho-order-summary cactcho-order-summary--editable" aria-label="Itens do pedido">
                {cart.map((item) => (
                  <article className="cactcho-summary-item cactcho-summary-item--editable" key={item.cartId}>
                    <div className="cactcho-summary-main">
                      <div className="cactcho-summary-title-row">
                        <strong>{item.name}</strong>
                        <span>{formatCurrency(itemUnitTotal(item) * item.quantity)}</span>
                      </div>

                      {item.removedIngredients.length > 0 && (
                        <small>Sem: {item.removedIngredients.join(', ')}</small>
                      )}

                      {item.additions.length > 0 && (
                        <small>+ {item.additions.map((addition) => addition.name).join(', ')}</small>
                      )}

                      {item.note && <small>Obs.: {item.note}</small>}

                      <div className="cactcho-item-controls">
                        <div className="cactcho-quantity-control" aria-label={`Quantidade de ${item.name}`}>
                          <button
                            type="button"
                            onClick={() => handleItemQuantity(item.cartId, -1)}
                            aria-label={`Diminuir quantidade de ${item.name}`}
                          >
                            −
                          </button>
                          <span aria-live="polite">{item.quantity}</span>
                          <button
                            type="button"
                            onClick={() => handleItemQuantity(item.cartId, 1)}
                            aria-label={`Aumentar quantidade de ${item.name}`}
                          >
                            +
                          </button>
                        </div>

                        <button
                          className="cactcho-item-action"
                          type="button"
                          onClick={() => handleItemEdit(item)}
                        >
                          Editar
                        </button>

                        <button
                          className="cactcho-item-action is-remove"
                          type="button"
                          onClick={() => handleItemRemove(item.cartId)}
                        >
                          Remover
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>

              <div className="cactcho-summary-total">
                <span>Subtotal dos produtos</span>
                <strong>{formatCurrency(cartTotal)}</strong>
              </div>

              <div className="cactcho-order-reference">Referência: <strong>{orderCode}</strong></div>
              <div className="cactcho-extra-actions"><button type="button" onClick={handleHelp}>Dicas do Cactchô</button><button type="button" onClick={()=>goToStep('clear-cart')}>Esvaziar carrinho</button></div>
              <p className="cactcho-summary-question">Tudo certo? No delivery, o frete será consultado à parte.</p>

              <div className="cactcho-bubble-actions cactcho-bubble-actions--summary">
                <button className="is-secondary" type="button" onClick={handleContinue}>
                  Continuar escolhendo
                </button>
                <button type="button" onClick={handleConfirmSummary}>
                  Finalizar pedido
                </button>
              </div>
            </>
          )}

          {bubbleStep === 'name' && (
            <>
              <span className="cactcho-bubble-name">CACTCHÔ</span>
              <strong id="cactcho-dialog-title" className="cactcho-bubble-greeting">
                Como posso te chamar?
              </strong>
              <p>Seu nome identifica o pedido. No final, você poderá escolher se deseja salvar os itens e o primeiro nome neste dispositivo.</p>

              <label className="cactcho-field">
                Seu nome
                <input
                  value={guidedCustomer.name}
                  onChange={(fieldEvent) => updateGuidedCustomer('name', fieldEvent.target.value)}
                  placeholder="Digite seu nome"
                  autoComplete="name"
                  autoFocus={!mobile}
                />
              </label>

              {formError && <p className="cactcho-form-error" role="alert">{formError}</p>}

              <div className="cactcho-bubble-actions cactcho-bubble-actions--summary">
                <button className="is-secondary" type="button" onClick={() => goToStep('summary')}>Voltar</button>
                <button type="button" onClick={handleNameNext}>Continuar</button>
              </div>
            </>
          )}

          {bubbleStep === 'fulfillment' && (
            <>
              <span className="cactcho-bubble-name">CACTCHÔ</span>
              <strong id="cactcho-dialog-title" className="cactcho-bubble-greeting">Como quer receber seu pedido?</strong>
              <p>Escolha a opção que fica melhor para você.</p>
              <div className="cactcho-fulfillment-options" role="group" aria-label="Forma de recebimento">
                <button type="button" className={guidedCustomer.fulfillment === 'delivery' ? 'is-selected' : ''} aria-pressed={guidedCustomer.fulfillment === 'delivery'} onClick={() => handleFulfillment('delivery')}>
                  <strong>Delivery</strong><small>Taxa de entrega a consultar</small>
                </button>
                <button type="button" className={guidedCustomer.fulfillment === 'pickup' ? 'is-selected' : ''} aria-pressed={guidedCustomer.fulfillment === 'pickup'} onClick={() => handleFulfillment('pickup')}>
                  <strong>Retirada no local</strong><small>{STORE.address}</small>
                </button>
              </div>
              <a className="cactcho-map-link" href={STORE.mapsUrl} target="_blank" rel="noopener noreferrer">Ver fachada no Google Maps ↗</a> <a className="cactcho-map-link store-directions-link" href={STORE.directionsUrl} target="_blank" rel="noopener noreferrer" title="Rota até o ponto aproximado na via; confira a fachada">Como chegar ↗</a>
              <div className="cactcho-bubble-actions">
                <button className="is-secondary" type="button" onClick={() => goToStep('name')}>Voltar</button>
              </div>
            </>
          )}

          {bubbleStep === 'address' && (
            <>
              <span className="cactcho-bubble-name">CACTCHÔ</span>
              <strong id="cactcho-dialog-title" className="cactcho-bubble-greeting">Onde vamos entregar?</strong>
              <p>Informe o endereço para a loja calcular a taxa de entrega. Os dados ficam salvos neste navegador até concluir o pedido.</p>
              <label className="cactcho-field">Rua ou localidade (obrigatório)
                <input value={guidedCustomer.street} onChange={event => updateGuidedCustomer('street', event.target.value)} autoComplete="address-line1" placeholder="Rua, povoado ou localidade" maxLength={150} autoFocus={!mobile} required />
              </label>
              <label className="cactcho-field">Número (se houver)
                <input value={guidedCustomer.number} onChange={event => updateGuidedCustomer('number', event.target.value)} placeholder="Ex.: 25 ou S/N" maxLength={40} />
              </label>
              <label className="cactcho-field">Bairro ou comunidade (obrigatório)
                <input value={guidedCustomer.neighborhood} onChange={event => updateGuidedCustomer('neighborhood', event.target.value)} autoComplete="address-level3" placeholder="Seu bairro ou comunidade" maxLength={120} required />
              </label>
              <label className="cactcho-field">Ponto de referência (opcional)
                <input value={guidedCustomer.reference} onChange={event => updateGuidedCustomer('reference', event.target.value)} placeholder="Próximo a..." maxLength={200} />
              </label>
              <div className="cactcho-location-box">
                <strong>Localização da entrega (opcional)</strong>
                <p>Autorize o GPS apenas se estiver no local de entrega. O link fica no rascunho e será enviado à loja junto com o pedido.</p>
                <div className="cactcho-extra-actions"><button type="button" disabled={locationPending} onClick={handleLocate}>{locationPending ? 'Localizando…' : 'Usar minha localização'}</button></div>
                <label className="cactcho-field">Ou cole um link do Google Maps<input type="url" inputMode="url" value={guidedCustomer.location || ''} maxLength={1000} onChange={e=>{locationToken.current++;setLocationPending(false);setLocationNotice('');updateGuidedCustomer('location',e.target.value);}} placeholder="https://maps.app.goo.gl/..."/></label>
                {guidedCustomer.location && <button className="cactcho-history-link" type="button" onClick={()=>{locationToken.current++;setLocationPending(false);setLocationNotice('Localização removida.');updateGuidedCustomer('location','');}}>Remover localização</button>}
                {locationNotice && <p role="status">{locationNotice}</p>}
              </div>
              <p className="cactcho-delivery-notice">Frete a consultar. A entrega e o valor final serão confirmados pelo WhatsApp.</p>
              {formError && <p className="cactcho-form-error" role="alert">{formError}</p>}
              <div className="cactcho-bubble-actions cactcho-bubble-actions--summary">
                <button className="is-secondary" type="button" onClick={() => goToStep('fulfillment')}>Voltar</button>
                <button type="button" onClick={handleAddressNext}>Continuar</button>
              </div>
            </>
          )}

          {bubbleStep === 'payment' && (
            <>
              <span className="cactcho-bubble-name">CACTCHÔ</span>
              <strong id="cactcho-dialog-title" className="cactcho-bubble-greeting">
                Certo, {guidedCustomer.name.split(' ')[0]}!
              </strong>
              <p>Como você prefere pagar?</p>

              <div className="cactcho-payment-options" role="group" aria-label="Forma de pagamento">
                {STORE.paymentMethods.map((method) => (
                  <button
                    key={method}
                    type="button"
                    className={guidedCustomer.payment === method ? 'is-selected' : ''}
                    aria-pressed={guidedCustomer.payment === method}
                    onClick={() => handlePaymentSelect(method)}
                  >
                    {method}
                  </button>
                ))}
              </div>
              <div className="cactcho-bubble-actions">
                <button className="is-secondary" type="button" onClick={() => goToStep(guidedCustomer.fulfillment === 'delivery' ? 'address' : 'fulfillment')}>Voltar</button>
              </div>
            </>
          )}

          {bubbleStep === 'change' && (
            <>
              <span className="cactcho-bubble-name">CACTCHÔ</span>
              <strong id="cactcho-dialog-title" className="cactcho-bubble-greeting">
                Vai precisar de troco?
              </strong>
              <p>Se precisar, diga para quanto. Se não, pode seguir sem troco.</p>
              {guidedCustomer.fulfillment === 'delivery' && <p className="cactcho-delivery-notice">O troco final depende da taxa de entrega.</p>}

              <label className="cactcho-field">
                Troco para
                <input
                  type="text"
                  inputMode="decimal"
                  value={guidedCustomer.changeFor}
                  onChange={(fieldEvent) => updateGuidedCustomer(
                    'changeFor',
                    sanitizeChangeValue(fieldEvent.target.value),
                  )}
                  placeholder="Ex.: 50,00"
                  autoFocus={!mobile}
                />
              </label>

              {formError && <p className="cactcho-form-error" role="alert">{formError}</p>}

              <div className="cactcho-bubble-actions cactcho-bubble-actions--checkout">
                <button className="is-secondary" type="button" onClick={handleNoChange}>
                  Sem troco
                </button>
                <button type="button" onClick={handleChangeNext}>Continuar</button>
              </div>
              <div className="cactcho-bubble-actions"><button className="is-secondary" type="button" onClick={() => goToStep('payment')}>Voltar</button></div>
            </>
          )}

          {bubbleStep === 'note' && (
            <>
              <span className="cactcho-bubble-name">CACTCHÔ</span>
              <strong id="cactcho-dialog-title" className="cactcho-bubble-greeting">
                Alguma observação?
              </strong>
              <p>É opcional. Se não tiver nada, pode deixar em branco.</p>

              <label className="cactcho-field">
                Observação
                <textarea
                  rows="3"
                  value={guidedCustomer.note}
                  onChange={(fieldEvent) => updateGuidedCustomer('note', fieldEvent.target.value)}
                  placeholder="Ex.: embalagem separada..."
                  autoFocus={!mobile}
                />
              </label>

              {formError && <p className="cactcho-form-error" role="alert">{formError}</p>}
              <div className="cactcho-bubble-actions cactcho-bubble-actions--summary">
                <button className="is-secondary" type="button" onClick={() => goToStep(guidedCustomer.payment === 'Dinheiro' ? 'change' : 'payment')}>Voltar</button>
                <button type="button" onClick={handleReview}>Revisar pedido</button>
              </div>
            </>
          )}

          {bubbleStep === 'review' && (
            <>
              <span className="cactcho-bubble-name">CACTCHÔ</span>
              <strong id="cactcho-dialog-title" className="cactcho-bubble-greeting">
                Só confirmando:
              </strong>

              <div className="cactcho-order-reference">Referência do pedido: <strong>{orderCode}</strong></div>
              <div className="cactcho-customer-review">
                <div><span>Nome</span><strong>{guidedCustomer.name}</strong></div>
                <div><span>Recebimento</span><strong>{guidedCustomer.fulfillment === 'delivery' ? 'Delivery' : 'Retirada no local'}</strong></div>
                <div><span>Endereço</span><strong>{guidedCustomer.fulfillment === 'delivery' ? deliveryAddress(guidedCustomer) : STORE.address}</strong></div>
                {guidedCustomer.fulfillment === 'delivery' && guidedCustomer.reference && <div><span>Referência</span><strong>{guidedCustomer.reference}</strong></div>}
                {guidedCustomer.fulfillment === 'delivery' && guidedCustomer.location && <div><span>Localização</span><strong><a className="cactcho-map-link" href={guidedCustomer.location} target="_blank" rel="noopener noreferrer">Conferir no Google Maps ↗</a></strong></div>}
                <div><span>Pagamento</span><strong>{guidedCustomer.payment}</strong></div>

                {guidedCustomer.payment === 'Dinheiro' && (
                  <div>
                    <span>Troco</span>
                    <strong>
                      {guidedCustomer.changeFor
                        ? `Para ${formatCurrency(Number(guidedCustomer.changeFor))}`
                        : 'Sem troco'}
                    </strong>
                  </div>
                )}

                <div>
                  <span>Observação</span>
                  <strong>{guidedCustomer.note || 'Sem observações'}</strong>
                </div>

                <div className="is-total">
                  <span>{guidedCustomer.fulfillment === 'delivery' ? 'Subtotal dos produtos' : 'Total'}</span>
                  <strong>{formatCurrency(cartTotal)}</strong>
                </div>
                {guidedCustomer.fulfillment === 'delivery' && <>
                  <div><span>Taxa de entrega</span><strong>A consultar</strong></div>
                  <div className="is-total"><span>Total final</span><strong>A confirmar</strong></div>
                </>}
              </div>

              <p>Os dados estão certos? O atendimento será confirmado pela loja.</p>
              {formError && <p className="cactcho-form-error" role="alert">{formError}</p>}

              <div className="cactcho-bubble-actions cactcho-bubble-actions--summary">
                <button className="is-secondary" type="button" onClick={() => goToStep('name')}>
                  Alterar dados
                </button>
                <button type="button" onClick={handleConfirmData}>Tudo certo</button>
              </div>
            </>
          )}

          {bubbleStep === 'success' && (
            <>
              <span className="cactcho-bubble-name">CACTCHÔ</span>
              <strong id="cactcho-dialog-title" className="cactcho-bubble-greeting">
                Perfeito!
              </strong>
              <div className="cactcho-order-reference">Referência do pedido: <strong>{orderCode}</strong></div>
              <p>Tudo prontinho, meu chegado! Confira sua comanda e escolha como enviar o pedido.</p>


              {formError && <p className="cactcho-form-error" role="alert">{formError}</p>}

              {guidedCustomer.fulfillment === 'delivery' && <p className="cactcho-delivery-notice">Confirme o frete, o total final e a disponibilidade com a loja.</p>}
              <div className="cactcho-bubble-actions cactcho-direct-send">
                <button type="button" onClick={() => handleWhatsApp()} disabled={!online}>Enviar pedido pelo WhatsApp</button>
              </div>
              <p className="receipt-hint">Abre a conversa da loja com o pedido em texto, pronto para enviar.</p>
              <OrderImage cart={cart} customer={guidedCustomer} orderCode={orderCode} online={online} onOpenChat={() => handleWhatsApp('image')} onShared={message=>{setCopyNotice(message);setManualOrder('');setFormError('');setBubbleStep('sentConfirm');}} />
              <div className="cactcho-bubble-actions cactcho-bubble-actions--summary">
                <button className="is-secondary" type="button" onClick={() => goToStep('review')}>Revisar</button>
                <button className="is-secondary" type="button" onClick={handleCopyOrder}>Copiar pedido em texto</button>
              </div>
              {!online && <p className="connection-notice" role="status">Sem conexão. Você pode copiar ou salvar a comanda e enviar quando a internet voltar.</p>}
              {copyNotice && <p role="status">{copyNotice}</p>}
              {manualOrder && <><label className="cactcho-field">Mensagem do pedido<textarea rows="6" readOnly value={manualOrder} onFocus={e=>e.target.select()}/></label><div className="cactcho-bubble-actions"><button type="button" onClick={()=>setBubbleStep('sentConfirm')}>Já copiei para enviar</button></div></>}

            </>
          )}

          {bubbleStep === 'sentConfirm' && (
            <>
              <span className="cactcho-bubble-name">CACTCHÔ</span>
              <strong id="cactcho-dialog-title" className="cactcho-bubble-greeting">
                Conseguiu enviar seu pedido?
              </strong>
              <div className="cactcho-order-reference">Referência: <strong>{orderCode}</strong></div>
              {copyNotice && <p role="status">{copyNotice}</p>}
              <p>Só vou limpar seu pedido depois da sua confirmação.</p>

              <div className="cactcho-bubble-actions cactcho-bubble-actions--summary">
                <button className="is-secondary" type="button" onClick={handleSentNo}>
                  Ainda não
                </button>
                <button type="button" onClick={handleSentYes}>
                  Sim, enviei
                </button>
              </div>
            </>
          )}

          {bubbleStep === 'done' && (
            <>
              <div className="cactcho-celebration">
                <div className="cactcho-confetti" aria-hidden="true">{Array.from({ length: 24 }, (_, i) => <i key={i} style={{ '--x': `${(i * 37) % 100}%`, '--delay': `${(i % 7) * 0.08}s`, '--drift': `${(i % 2 ? 1 : -1) * (18 + i * 2)}px`, '--turn': `${(i % 2 ? 1 : -1) * (180 + i * 22)}deg`, '--confetti-color': ['#e6a52a', '#a44725', '#427d42', '#edc16c'][i % 4] }} />)}</div>
                <div className="cactcho-thanks-mark" aria-hidden="true">✓</div>
                <span className="cactcho-celebration-kicker">MENSAGEM ENVIADA POR VOCÊ</span>
                <strong id="cactcho-dialog-title" className="cactcho-bubble-greeting">Eita, valeu{completed?.name ? `, ${completed.name}` : ''}!</strong>
                <p className="cactcho-thanks-lead">Obrigado pela preferência!</p>
                {completed?.orderCode && <div className="cactcho-order-reference">Referência: <strong>{completed.orderCode}</strong></div>}
                <p>{completed?.fulfillment === 'delivery' ? 'Aguarde a confirmação do pedido, do frete e da previsão de entrega pelo WhatsApp.' : 'Aguarde a confirmação do pedido e do horário para retirada pelo WhatsApp.'}</p>
                <p className="cactcho-thanks-tagline">NORDESTE É TRADIÇÃO. É SABOR. É CACTUS!</p>
              </div>
              <div className="cactcho-history-card">
                <strong>Quer repetir depois?</strong>
                <p>Se você escolher salvar, guardaremos apenas os itens, quantidades, adicionais, retiradas e seu primeiro nome neste navegador. Não guardaremos endereço, pagamento ou observações no histórico.</p>
                <div className="cactcho-bubble-actions"><button type="button" className="is-secondary" onClick={handleSaveHistory} disabled={historyNotice === 'Último pedido salvo neste dispositivo!'}>Salvar último pedido neste dispositivo</button></div>
                {historyNotice && <p className="cactcho-inline-status" role="status">{historyNotice}</p>}
                {lastOrder && <button className="cactcho-history-link" type="button" onClick={handleForgetHistory}>Apagar pedido salvo</button>}
              </div>
              <div className="cactcho-bubble-actions">
                <button type="button" onClick={closeBubble}>Voltar ao cardápio</button>
              </div>
            </>
          )}
          </div>
        </section>
      )}

      <aside
        className={`cactcho-stage cactcho-stage--isolated ${compact ? 'is-compact' : ''}`}
        aria-label="Cactchô, mascote da Cactus Burguer"
      >
        <button
          ref={mascotButtonRef}
          className="cactcho-mascot-button"
          type="button"
          onClick={handleMascotTap}
          aria-label={bubbleOpen ? 'Cactchô está com o atendimento aberto' : 'Abrir atendimento do Cactchô'}
          aria-expanded={bubbleOpen}
          aria-controls={bubbleOpen && !productModalOpen ? "cactcho-dialog" : undefined}
        >
          <span className="cactcho-mascot-art">
          <span className={`cactcho-mascot-reaction ${reaction ? `reaction-${reaction % 2}` : ''}`}>
          {(!rive || loadFailed) && <img className="cactcho-fallback-image cactcho-loading-art" src="/images/cactcho-fallback-v100.webp" alt="" width="192" height="192" />}
          {!loadFailed && <RiveComponent className={`cactcho-canvas${!rive ? ' cactcho-canvas-loading' : ''}`} />}
          </span>
          </span>
          <span className="cactcho-mobile-label">Cactchô</span>
        </button>
      </aside>
    </div>
  );
}
