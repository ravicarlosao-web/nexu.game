import { useCallback, useEffect, useRef, useState } from 'react';
import { soundEngine } from './audio/soundEngine';
import { GameHUD } from './components/GameHUD';
import { OfficeDrawers } from './components/OfficeDrawers';
import { TitleScreen } from './components/TitleScreen';
import { ACHIEVEMENTS, STRATEGIC_GOALS } from './data/gameCatalog';
import {
  acquireRivalAction,
  advanceSimulation,
  buyFurnitureAction,
  buySecurityUpgradeAction,
  buyServerCapacityAction,
  buyStockAction,
  buybackEquityAction,
  clearSavedGame,
  createInitialGameState,
  depositReserveAction,
  fileOutgoingLawsuitAction,
  fixContractBugsAction,
  hireFreelancerAction,
  hireLawyerAction,
  launchIpoAction,
  loadSavedGame,
  maintainAllDesksAction,
  maintainDeskAction,
  openBranchAction,
  payOffLoanAction,
  paySalariesNowAction,
  promoteEmployeeAction,
  raiseFundingRoundAction,
  recruitCandidateAction,
  refreshCandidatesAction,
  refreshContractsAction,
  refreshLawsuitOpportunitiesAction,
  resolveLawsuitAction,
  resolveMarketEventAction,
  resolveSupportTicketAction,
  restTeamAction,
  saveGame,
  selectActiveBuildProductAction,
  sellStockAction,
  setAiServiceAction,
  setEmployeeAssignmentAction,
  startBuildOwnProductAction,
  startContractAction,
  startRefactorSprintAction,
  startStateMegaContractAction,
  takeLoanAction,
  toggleBenefitAction,
  triggerOfficeActivityAction,
  unlockTechAction,
  updateCustomizationAction,
  upgradeDeskPcAction,
  upgradeOfficeAction,
  upgradeSaasAction,
  withdrawReserveAction,
} from './engine/gameLogic';
import { OfficeSceneManager } from './three/OfficeSceneManager';
import {
  ActiveTab,
  BenefitId,
  ContractOffer,
  FloatingToast,
  FurnitureId,
  GameState,
  HoveredDeskInfo,
  OfficeActivityId,
  OfficeTheme,
  OwnProductId,
  SecurityUpgradeId,
  WorldCallout,
} from './types/game';

export default function App() {
  const [savedSnapshot] = useState<GameState | null>(() => loadSavedGame());
  const [gameState, setGameState] = useState<GameState>(() =>
    savedSnapshot ? savedSnapshot : createInitialGameState(),
  );
  const [activeTab, setActiveTab] = useState<ActiveTab>(null);
  const [selectedDeskIndex, setSelectedDeskIndex] = useState<number | null>(null);
  const [dockCollapsed, setDockCollapsed] = useState(false);
  const [showCallouts, setShowCallouts] = useState(true);
  const [photoMode, setPhotoMode] = useState(false);
  const [muted, setMuted] = useState(false);
  const [toasts, setToasts] = useState<FloatingToast[]>([]);

  const canvasMountRef = useRef<HTMLDivElement | null>(null);
  const calloutContainerRef = useRef<HTMLDivElement | null>(null);
  const popupsContainerRef = useRef<HTMLDivElement | null>(null);
  const hoverTooltipRef = useRef<HTMLDivElement | null>(null);
  const sceneRef = useRef<OfficeSceneManager | null>(null);
  const stateRef = useRef<GameState>(gameState);

  const calloutNodesRef = useRef<Map<string, HTMLButtonElement>>(new Map());
  const latestCalloutsRef = useRef<Map<string, WorldCallout>>(new Map());
  const popupNodesRef = useRef<Map<string, HTMLDivElement>>(new Map());

  stateRef.current = gameState;

  const pushToast = useCallback(
    (text: string, tone: FloatingToast['tone'] = 'info') => {
      const id = `tst_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
      setToasts((prev) => [...prev.slice(-2), { id, text, tone }]);
      window.setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 3600);
    },
    [],
  );

  const handleCalloutClick = useCallback((callout: WorldCallout) => {
    soundEngine.click();
    if (callout.type === 'hire') {
      setSelectedDeskIndex(callout.deskIndex ?? null);
      setActiveTab('team');
    } else if (callout.type === 'contract') {
      setActiveTab('contracts');
    } else if (callout.type === 'upgrade_office') {
      setActiveTab('tech');
    } else if (callout.type === 'upgrade_pc') {
      setSelectedDeskIndex(callout.deskIndex ?? null);
      setActiveTab('hardware');
    }
  }, []);

  const updateCalloutOverlay = useCallback(
    (callouts: WorldCallout[]) => {
      const container = calloutContainerRef.current;
      if (!container) return;

      const activeIds = new Set(callouts.map((c) => c.id));
      for (const [id, el] of calloutNodesRef.current.entries()) {
        if (!activeIds.has(id)) {
          el.remove();
          calloutNodesRef.current.delete(id);
          latestCalloutsRef.current.delete(id);
        }
      }

      for (const c of callouts) {
        latestCalloutsRef.current.set(c.id, c);
        let btn = calloutNodesRef.current.get(c.id);
        if (!btn) {
          btn = document.createElement('button');
          btn.type = 'button';
          btn.className =
            'pointer-events-auto absolute top-0 left-0 -translate-x-1/2 -translate-y-full bg-white border border-[#DCE3EC] rounded-2xl px-3.5 py-2 shadow-[0_10px_26px_rgba(15,23,42,0.13)] hover:scale-105 transition-transform text-left cursor-pointer';
          btn.innerHTML = `
            <div data-role="label" class="text-[11px] font-semibold text-[#475569] leading-tight whitespace-nowrap"></div>
            <div data-role="sublabel" class="text-sm font-extrabold font-mono-num text-[#111827] leading-tight whitespace-nowrap"></div>
            <div class="absolute left-1/2 -bottom-1.5 -translate-x-1/2 w-3 h-3 bg-white border-r border-b border-[#DCE3EC] rotate-45"></div>
          `;
          const calloutId = c.id;
          btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const current = latestCalloutsRef.current.get(calloutId);
            if (current) handleCalloutClick(current);
          });
          container.appendChild(btn);
          calloutNodesRef.current.set(c.id, btn);
        }

        const labelEl = btn.querySelector('[data-role="label"]') as HTMLElement | null;
        const subEl = btn.querySelector('[data-role="sublabel"]') as HTMLElement | null;
        if (labelEl && labelEl.textContent !== c.label) labelEl.textContent = c.label;
        if (subEl && subEl.textContent !== c.sublabel) subEl.textContent = c.sublabel;

        btn.style.display = c.visible ? 'block' : 'none';
        btn.style.transform = `translate3d(${Math.round(c.x)}px, ${Math.round(c.y)}px, 0)`;
        btn.style.opacity = c.affordable ? '1' : '0.82';
      }
    },
    [handleCalloutClick],
  );

  const updatePopupsOverlay = useCallback(
    (popups: { id: string; text: string; color: string; x: number; y: number; opacity: number }[]) => {
      const container = popupsContainerRef.current;
      if (!container) return;

      const activeIds = new Set(popups.map((p) => p.id));
      for (const [id, el] of popupNodesRef.current.entries()) {
        if (!activeIds.has(id)) {
          el.remove();
          popupNodesRef.current.delete(id);
        }
      }

      for (const p of popups) {
        let el = popupNodesRef.current.get(p.id);
        if (!el) {
          el = document.createElement('div');
          el.className =
            'absolute top-0 left-0 -translate-x-1/2 -translate-y-full font-mono-num font-extrabold text-sm px-2.5 py-1 rounded-full bg-white/95 border border-[#DCE3EC] shadow-md whitespace-nowrap';
          el.textContent = p.text;
          el.style.color = p.color;
          container.appendChild(el);
          popupNodesRef.current.set(p.id, el);
        }
        el.style.transform = `translate3d(${Math.round(p.x)}px, ${Math.round(p.y)}px, 0)`;
        el.style.opacity = p.opacity.toFixed(2);
      }
    },
    [],
  );

  const updateHoverTooltip = useCallback((info: HoveredDeskInfo | null) => {
    const el = hoverTooltipRef.current;
    if (!el) return;
    if (!info || stateRef.current.screen !== 'playing') {
      el.style.display = 'none';
      return;
    }

    el.style.display = 'block';
    el.style.transform = `translate3d(${Math.round(info.x)}px, ${Math.round(info.y - 12)}px, 0)`;
    const energyBarColor =
      info.energy < 25 ? '#DC2626' : info.energy < 55 ? '#F59E0B' : '#22C55E';

    el.innerHTML = info.employeeName
      ? `
      <div class="flex items-center justify-between gap-2 mb-1">
        <span class="text-xs font-extrabold text-[#111827]">${info.employeeName}</span>
        <span class="text-[10px] font-bold px-1.5 py-0.5 rounded bg-[#F1F5F9] text-[#334155]">${info.specialty}</span>
      </div>
      <div class="text-[11px] text-[#64748B]">${info.roleLabel}${info.traitLabel ? ` · ${info.traitLabel}` : ''}</div>
      <div class="text-[11px] font-semibold text-[#0284C7] mt-0.5">${info.statusText} · ${info.outputPerSec.toFixed(1)} pts/s</div>
      <div class="text-[10px] text-[#475569] truncate">Foco: ${info.assignmentLabel} · PC ${info.pcHealth}%</div>
      <div class="mt-1.5 h-1.5 w-full rounded-full bg-[#EEF2F6] overflow-hidden">
        <div style="width:${info.energy}%;background:${energyBarColor};height:100%"></div>
      </div>
    `
      : `
      <div class="text-xs font-bold text-[#111827]">Estação #${info.deskIndex + 1}</div>
      <div class="text-[11px] text-[#64748B]">PC Saúde ${info.pcHealth}% · Clique para contratar</div>
    `;
  }, []);

  useEffect(() => {
    const mount = canvasMountRef.current;
    if (!mount) return;

    const manager = new OfficeSceneManager(mount, stateRef.current, {
      onDeskClick: (deskIndex) => {
        soundEngine.click();
        const cur = stateRef.current;
        const desk = cur.desks.find((d) => d.index === deskIndex);
        setSelectedDeskIndex(deskIndex);
        if (desk && !desk.employeeId) {
          setActiveTab('team');
        } else {
          setActiveTab('hardware');
        }
      },
      onWallClick: () => {
        soundEngine.click();
        setActiveTab('tech');
      },
      onCalloutsUpdate: updateCalloutOverlay,
      onHoverDesk: updateHoverTooltip,
      onPopupsUpdate: updatePopupsOverlay,
    });
    sceneRef.current = manager;

    return () => {
      manager.dispose();
      sceneRef.current = null;
    };
  }, [updateCalloutOverlay, updateHoverTooltip, updatePopupsOverlay]);

  useEffect(() => {
    sceneRef.current?.updateState(gameState);
  }, [gameState]);

  useEffect(() => {
    let lastTime = performance.now();
    let accum = 0;
    let rafId = 0;

    const step = (now: number) => {
      const rawDt = (now - lastTime) / 1000;
      lastTime = now;
      const dt = Math.min(rawDt, 0.05);

      if (stateRef.current.screen === 'playing' && stateRef.current.speed > 0) {
        accum += dt;
        if (accum >= 0.08) {
          const tickDt = accum;
          accum = 0;
          setGameState((prev) => {
            const { next, events } = advanceSimulation(prev, tickDt);
            for (const c of events.completedContracts) {
              soundEngine.contractDone();
              sceneRef.current?.addPopup3D(
                `+$${c.payout.toLocaleString('pt-BR')}`,
                '#16A34A',
                Math.floor(Math.random() * Math.max(1, prev.employees.length)),
              );
              const bonusTag = c.earlyBonus ? ' (Antecipado!)' : c.latePenalty ? ' (Com Multa)' : '';
              pushToast(
                `${c.title} entregue${bonusTag}: +$${c.payout.toLocaleString('pt-BR')}`,
                'positive',
              );
              if (c.vipUnlocked) {
                pushToast(`Novo Cliente VIP Recorrente: ${c.vipUnlocked}!`, 'level');
              }
              if (c.sustentationCreated) {
                pushToast(
                  `Sustentação Pós-Entrega assinada: +$${c.sustentationCreated.toLocaleString('pt-BR')}/mês`,
                  'info',
                );
              }
            }
            for (const cancelled of events.cancelledContracts) {
              soundEngine.error();
              pushToast(`Contrato cancelado por atraso: ${cancelled} (multa aplicada)`, 'negative');
            }
            if (events.auditResult) {
              const a = events.auditResult;
              if (a.passed) {
                soundEngine.levelUp();
                sceneRef.current?.addPopup3D(`+$${a.amount.toLocaleString('pt-BR')} Auditoria`, '#16A34A');
                pushToast(
                  `Auditoria Surpresa APROVADA em ${a.contractTitle}: Bônus +$${a.amount.toLocaleString('pt-BR')} e +4 Rep!`,
                  'positive',
                );
              } else {
                soundEngine.error();
                pushToast(
                  `Glosa de Auditoria em ${a.contractTitle}: -$${a.amount.toLocaleString('pt-BR')}${
                    a.usedReserve ? ' (coberto pela Reserva)' : ''
                  }`,
                  'negative',
                );
              }
            }
            if (events.productUpgraded) {
              soundEngine.levelUp();
              sceneRef.current?.spawnUpgradeBurst(undefined, '#0284C7');
              pushToast(
                `${events.productUpgraded.name} atingiu Nível ${events.productUpgraded.level}!`,
                'level',
              );
            }
            if (events.newSupportTicket) {
              pushToast(
                `Novo Chamado de Suporte (${events.newSupportTicket.clientName}) · ${events.newSupportTicket.daysLeft}d!`,
                'info',
              );
            }
            if (events.expiredSupportTicket) {
              soundEngine.error();
              pushToast(
                `Chamado de ${events.expiredSupportTicket} expirado: -5 Reputação!`,
                'negative',
              );
            }
            if (events.leveledUp) {
              soundEngine.levelUp();
              sceneRef.current?.spawnUpgradeBurst(undefined, '#8FE32E');
              sceneRef.current?.addPopup3D(`NÍVEL ${events.leveledUp}!`, '#111827');
              pushToast(`Empresa subiu para o Nível ${events.leveledUp}!`, 'level');
            }
            if (events.economyChanged) {
              const label =
                events.economyChanged === 'expansao'
                  ? 'Economia em Expansão!'
                  : events.economyChanged === 'recessao'
                  ? 'Alerta: Economia em Recessão'
                  : 'Economia Estabilizada';
              pushToast(label, events.economyChanged === 'recessao' ? 'negative' : 'info');
            }
            if (events.investorOutcome) {
              pushToast(
                events.investorOutcome.success
                  ? `Meta da ${events.investorOutcome.roundName} cumprida! +45 Score`
                  : `Meta da ${events.investorOutcome.roundName} não atingida (-40 Score)`,
                events.investorOutcome.success ? 'positive' : 'negative',
              );
            }
            if (events.monthSettled) {
              const rep = events.monthSettled;
              pushToast(
                `Fechamento Mês ${rep.month}: ${rep.netProfit >= 0 ? '+' : '-'}$${Math.abs(rep.netProfit).toLocaleString('pt-BR')} líquido`,
                rep.netProfit >= 0 ? 'info' : 'negative',
              );
            }
            if (events.newEvent) {
              pushToast(`Evento: ${events.newEvent.title}`, 'info');
            }
            if (events.newLawsuit) {
              soundEngine.error();
              sceneRef.current?.addPopup3D('PROCESSO JUDICIAL!', '#DC2626');
              pushToast(
                `Novo processo de ${events.newLawsuit.opponent}: $${events.newLawsuit.claimAmount.toLocaleString('pt-BR')}`,
                'negative',
              );
            }
            if (events.lawsuitResolved) {
              const lr = events.lawsuitResolved;
              if (lr.won) {
                soundEngine.levelUp();
                sceneRef.current?.spawnUpgradeBurst(undefined, '#16A34A');
                sceneRef.current?.addPopup3D(`+$${lr.amount.toLocaleString('pt-BR')} Tribunal`, '#16A34A');
                pushToast(
                  `Vitória judicial em ${lr.title}: +$${lr.amount.toLocaleString('pt-BR')}!`,
                  'positive',
                );
              } else {
                soundEngine.error();
                pushToast(
                  `Derrota judicial em ${lr.title}: -$${lr.amount.toLocaleString('pt-BR')}`,
                  'negative',
                );
              }
            }
            for (const achId of events.achievementsUnlocked) {
              const spec = ACHIEVEMENTS.find((a) => a.id === achId);
              if (spec) {
                soundEngine.levelUp();
                pushToast(`Conquista: ${spec.title} (+$${spec.rewardCash.toLocaleString('pt-BR')})`, 'level');
              }
            }
            for (const goalId of events.goalsCompleted) {
              const gSpec = STRATEGIC_GOALS.find((g) => g.id === goalId);
              if (gSpec) {
                soundEngine.levelUp();
                pushToast(`Meta Concluída: ${gSpec.title} (+$${gSpec.rewardCash.toLocaleString('pt-BR')})`, 'level');
              }
            }
            if (
              events.completedContracts.length > 0 ||
              events.cancelledContracts.length > 0 ||
              events.productUpgraded ||
              events.auditResult ||
              events.newLawsuit ||
              events.lawsuitResolved ||
              events.monthSettled ||
              events.leveledUp
            ) {
              saveGame(next);
            }
            return next;
          });
        }
      }
      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [pushToast]);

  useEffect(() => {
    const id = window.setInterval(() => {
      if (stateRef.current.screen === 'playing') {
        saveGame(stateRef.current);
      }
    }, 5000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (stateRef.current.screen === 'title') return;
      if ((e.target as HTMLElement)?.tagName === 'INPUT') return;

      if (e.key === 'Escape') {
        if (photoMode) {
          setPhotoMode(false);
        } else if (activeTab) {
          setActiveTab(null);
        } else if (stateRef.current.screen === 'playing') {
          setGameState((prev) => ({ ...prev, screen: 'paused' }));
        } else if (stateRef.current.screen === 'paused') {
          setGameState((prev) => ({ ...prev, screen: 'playing' }));
        }
      } else if (e.key === ' ' && stateRef.current.screen === 'playing') {
        e.preventDefault();
        setGameState((prev) => ({ ...prev, speed: prev.speed === 0 ? 1 : 0 }));
      } else if ((e.key === 'h' || e.key === 'H') && stateRef.current.screen === 'playing') {
        setDockCollapsed((c) => !c);
      } else if ((e.key === 'f' || e.key === 'F') && stateRef.current.screen === 'playing') {
        setPhotoMode((p) => !p);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeTab, photoMode]);

  const applyAction = (
    fn: (s: GameState) => { next: GameState; ok: boolean; error?: string },
    successMsg?: string,
    sfx: 'click' | 'hire' | 'upgrade' | 'loan' = 'click',
    burstDeskIndex?: number,
  ) => {
    const res = fn(stateRef.current);
    if (!res.ok) {
      soundEngine.error();
      if (res.next !== stateRef.current) {
        setGameState(res.next);
        saveGame(res.next);
      }
      pushToast(res.error || 'Ação indisponível.', 'negative');
      return;
    }
    soundEngine[sfx]();
    if (sfx === 'hire' || sfx === 'upgrade') {
      sceneRef.current?.spawnUpgradeBurst(burstDeskIndex);
    }
    setGameState(res.next);
    saveGame(res.next);
    if (successMsg) pushToast(successMsg, 'positive');
  };

  const handleStartNew = () => {
    soundEngine.click();
    clearSavedGame();
    const fresh = { ...createInitialGameState(), screen: 'playing' as const };
    setGameState(fresh);
    setActiveTab(null);
    saveGame(fresh);
  };

  const handleContinue = () => {
    soundEngine.click();
    setGameState((prev) => ({ ...prev, screen: 'playing' }));
  };

  const handleCapturePhoto = () => {
    const dataUrl = sceneRef.current?.captureScreenshot();
    if (!dataUrl) return;
    const link = document.createElement('a');
    link.download = `nexus-ti-escritorio-mes${stateRef.current.month}.png`;
    link.href = dataUrl;
    link.click();
    soundEngine.click();
    pushToast('Foto do escritório salva!', 'positive');
  };

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-[#E8ECF2]">
      <div ref={canvasMountRef} className="fixed inset-0 z-0" />

      {gameState.screen === 'title' ? (
        <TitleScreen
          hasSavedGame={!!savedSnapshot}
          savedCash={savedSnapshot?.cash}
          savedLevel={savedSnapshot?.level}
          onStartNew={handleStartNew}
          onContinue={handleContinue}
        />
      ) : (
        <>
          <GameHUD
            state={gameState}
            activeTab={activeTab}
            dockCollapsed={dockCollapsed}
            showCallouts={showCallouts}
            photoMode={photoMode}
            muted={muted}
            toasts={toasts}
            calloutContainerRef={calloutContainerRef}
            popupsContainerRef={popupsContainerRef}
            hoverTooltipRef={hoverTooltipRef}
            onSelectTab={(tab) => {
              soundEngine.click();
              setActiveTab(tab);
            }}
            onToggleDock={() => setDockCollapsed((c) => !c)}
            onToggleCallouts={() => setShowCallouts((v) => !v)}
            onTogglePhotoMode={() => {
              soundEngine.click();
              setActiveTab(null);
              setPhotoMode((p) => !p);
            }}
            onCapturePhoto={handleCapturePhoto}
            onToggleDayNight={() => {
              soundEngine.click();
              setGameState((prev) => ({
                ...prev,
                dayNightAuto: !prev.dayNightAuto,
                timeOfDay: !prev.dayNightAuto ? prev.timeOfDay : 0.28,
              }));
            }}
            onToggleMute={() => {
              const nextMuted = !muted;
              soundEngine.muted = nextMuted;
              setMuted(nextMuted);
            }}
            onSetSpeed={(speed) => {
              soundEngine.click();
              setGameState((prev) => ({ ...prev, speed }));
            }}
            onCameraPreset={(preset) => {
              soundEngine.click();
              sceneRef.current?.focusPreset(preset);
            }}
            onFixBugs={(contractId) => {
              applyAction(
                (s) => fixContractBugsAction(s, contractId),
                'Bugs corrigidos pela equipe!',
                'upgrade',
              );
              sceneRef.current?.addPopup3D('Bugs Corrigidos!', '#0284C7');
            }}
            onResolveEvent={(choice) => {
              const res = resolveMarketEventAction(stateRef.current, choice);
              if (res.ok) {
                soundEngine.click();
                setGameState(res.next);
                saveGame(res.next);
                pushToast(res.message, 'info');
              }
            }}
            onResume={() => setGameState((prev) => ({ ...prev, screen: 'playing' }))}
            onContinueEndless={() =>
              setGameState((prev) => ({
                ...prev,
                screen: 'playing',
                victoryAcknowledged: true,
              }))
            }
            onResetGame={handleStartNew}
            onEmergencyLoan={() => {
              soundEngine.loan();
              setGameState((prev) => ({
                ...prev,
                screen: 'playing',
                cash: prev.cash + 20000,
                activeLoans: [
                  ...prev.activeLoans,
                  {
                    id: `rescue_${Date.now()}`,
                    name: 'Resgate Emergencial',
                    principal: 20000,
                    remainingBalance: 24000,
                    monthlyPayment: 3000,
                    installmentsLeft: 8,
                  },
                ],
              }));
            }}
          />

          {!photoMode && (
            <OfficeDrawers
              activeTab={activeTab}
              selectedDeskIndex={selectedDeskIndex}
              state={gameState}
              onClose={() => setActiveTab(null)}
              onStartContract={(offer: ContractOffer) => {
                applyAction(
                  (s) => startContractAction(s, offer),
                  `Projeto iniciado: ${offer.title}`,
                  'click',
                );
              }}
              onStartStateMegaContract={() => {
                applyAction(
                  (s) => startStateMegaContractAction(s),
                  'Megaprojeto Estatal $100M iniciado! Toda a empresa focada nele!',
                  'upgrade',
                );
                sceneRef.current?.addPopup3D('CONTRATO $100M!', '#F59E0B');
              }}
              onRefreshContracts={() => {
                soundEngine.click();
                setGameState((prev) => refreshContractsAction(prev));
                pushToast('Novas ofertas de contratos carregadas!', 'info');
              }}
              onFixBugs={(contractId) => {
                applyAction(
                  (s) => fixContractBugsAction(s, contractId),
                  'Bugs corrigidos!',
                  'upgrade',
                );
              }}
              onResolveSupportTicket={(ticketId) => {
                applyAction(
                  (s) => resolveSupportTicketAction(s, ticketId),
                  'Chamado de sustentação atendido! +2 Reputação e bônus no caixa!',
                  'upgrade',
                );
              }}
              onStartRefactorSprint={() =>
                applyAction(
                  (s) => startRefactorSprintAction(s),
                  'Sprint de Refatoração iniciado (3 dias)!',
                  'upgrade',
                )
              }
              onUpgradeSaas={() =>
                applyAction((s) => upgradeSaasAction(s), 'Produto SaaS implantado! MRR ativo.', 'upgrade')
              }
              onStartBuildOwnProduct={(productId: OwnProductId) =>
                applyAction(
                  (s) => startBuildOwnProductAction(s, productId),
                  'Construção do produto próprio iniciada em paralelo!',
                  'upgrade',
                )
              }
              onSelectActiveBuildProduct={(productId: OwnProductId) =>
                applyAction(
                  (s) => selectActiveBuildProductAction(s, productId),
                  'Foco de construção alterado!',
                  'click',
                )
              }
              onSetEmployeeAssignment={(empId, assignment) =>
                applyAction((s) => setEmployeeAssignmentAction(s, empId, assignment), undefined, 'click')
              }
              onRefreshCandidates={() =>
                applyAction((s) => refreshCandidatesAction(s), 'Novos candidatos disponíveis!', 'click')
              }
              onRecruitCandidate={(candidateId, negotiation, deskIndex) =>
                applyAction(
                  (s) => recruitCandidateAction(s, candidateId, negotiation, deskIndex),
                  'Novo desenvolvedor contratado!',
                  'hire',
                  deskIndex,
                )
              }
              onHireFreelancer={(offerId, contractId) =>
                applyAction(
                  (s) => hireFreelancerAction(s, offerId, contractId),
                  'Freelancer alocado na equipe!',
                  'hire',
                )
              }
              onToggleBenefit={(benefitId: BenefitId) =>
                applyAction((s) => toggleBenefitAction(s, benefitId), 'Política de benefícios atualizada!', 'click')
              }
              onPromote={(empId) =>
                applyAction((s) => promoteEmployeeAction(s, empId), 'Desenvolvedor promovido!', 'upgrade')
              }
              onRestTeam={() => {
                applyAction((s) => restTeamAction(s), 'Energia 100% restaurada! Moral em alta.', 'upgrade');
                sceneRef.current?.addPopup3D('Energia 100%!', '#0284C7');
              }}
              onPaySalaries={() =>
                applyAction(
                  (s) => paySalariesNowAction(s),
                  'Salários pagos! +20% bônus de moral ativo',
                  'upgrade',
                )
              }
              onFollowEmployee={(deskIndex) => {
                soundEngine.click();
                sceneRef.current?.followEmployee(deskIndex);
                setActiveTab(null);
                pushToast(`Acompanhando Estação #${deskIndex + 1}`, 'info');
              }}
              onUpgradeDeskPc={(deskIndex) =>
                applyAction(
                  (s) => upgradeDeskPcAction(s, deskIndex),
                  `PC da Estação #${deskIndex + 1} atualizado!`,
                  'upgrade',
                  deskIndex,
                )
              }
              onMaintainDesk={(deskIndex) =>
                applyAction(
                  (s) => maintainDeskAction(s, deskIndex),
                  `PC #${deskIndex + 1} revisado e 100% saudável!`,
                  'upgrade',
                  deskIndex,
                )
              }
              onMaintainAllDesks={() =>
                applyAction(
                  (s) => maintainAllDesksAction(s),
                  'Manutenção preventiva concluída em todos os PCs!',
                  'upgrade',
                )
              }
              onBuyServerCapacity={(packId) =>
                applyAction(
                  (s) => buyServerCapacityAction(s, packId),
                  'Capacidade de servidores expandida!',
                  'upgrade',
                )
              }
              onBuySecurityUpgrade={(upgradeId: SecurityUpgradeId) =>
                applyAction(
                  (s) => buySecurityUpgradeAction(s, upgradeId),
                  'Segurança cibernética atualizada!',
                  'upgrade',
                )
              }
              onBuyFurniture={(fid: FurnitureId) =>
                applyAction(
                  (s) => buyFurnitureAction(s, fid),
                  'Novo móvel instalado no escritório 3D!',
                  'upgrade',
                )
              }
              onSetAiService={(tier) =>
                applyAction(
                  (s) => setAiServiceAction(s, tier),
                  tier === 0 ? 'Assistente de IA pausado.' : `IA Nível ${tier} ativada!`,
                  'upgrade',
                )
              }
              onTakeLoan={(offerId) =>
                applyAction((s) => takeLoanAction(s, offerId), 'Crédito depositado no caixa!', 'loan')
              }
              onPayOffLoan={(loanId) =>
                applyAction((s) => payOffLoanAction(s, loanId), 'Empréstimo quitado! +35 Score.', 'upgrade')
              }
              onDepositReserve={(amount) =>
                applyAction(
                  (s) => depositReserveAction(s, amount),
                  `+$${amount.toLocaleString('pt-BR')} transferido para a Reserva de Emergência!`,
                  'loan',
                )
              }
              onWithdrawReserve={(amount) =>
                applyAction(
                  (s) => withdrawReserveAction(s, amount),
                  'Reserva de Emergência resgatada para o caixa!',
                  'click',
                )
              }
              onRaiseFundingRound={(roundId) =>
                applyAction(
                  (s) => raiseFundingRoundAction(s, roundId),
                  'Aporte de investidores creditado!',
                  'loan',
                )
              }
              onBuybackEquity={() =>
                applyAction((s) => buybackEquityAction(s), 'Participação societária recomprada!', 'upgrade')
              }
              onLaunchIpo={() =>
                applyAction(
                  (s) => launchIpoAction(s),
                  'IPO realizado na Bolsa! Capital captado!',
                  'upgrade',
                )
              }
              onAcquireRival={(rivalId) =>
                applyAction(
                  (s) => acquireRivalAction(s, rivalId),
                  'Aquisição concluída! Clientes VIP, SaaS e devs incorporados!',
                  'upgrade',
                )
              }
              onUnlockTech={(techId) =>
                applyAction((s) => unlockTechAction(s, techId), 'Tecnologia desbloqueada!', 'upgrade')
              }
              onUpgradeOffice={() =>
                applyAction((s) => upgradeOfficeAction(s), 'Escritório expandido!', 'upgrade')
              }
              onOpenBranch={(branchId) =>
                applyAction((s) => openBranchAction(s, branchId), 'Nova filial inaugurada!', 'upgrade')
              }
              onUpdateCustom={(name: string, theme: OfficeTheme) => {
                soundEngine.click();
                setGameState((prev) => {
                  const next = updateCustomizationAction(prev, name, theme);
                  saveGame(next);
                  return next;
                });
              }}
              onToggleDayNight={() => {
                soundEngine.click();
                setGameState((prev) => ({
                  ...prev,
                  dayNightAuto: !prev.dayNightAuto,
                  timeOfDay: !prev.dayNightAuto ? prev.timeOfDay : 0.28,
                }));
              }}
              onHireLawyer={(tier) => {
                const res = hireLawyerAction(stateRef.current, tier);
                if (!res.ok) {
                  soundEngine.error();
                  pushToast(res.error || 'Não foi possível contratar.', 'negative');
                  return;
                }
                soundEngine.upgrade();
                setGameState(res.next);
                saveGame(res.next);
                pushToast(res.message || 'Assessoria jurídica atualizada!', 'positive');
              }}
              onFileLawsuit={(oppId) => {
                const res = fileOutgoingLawsuitAction(stateRef.current, oppId);
                if (!res.ok) {
                  soundEngine.error();
                  pushToast(res.error || 'Não foi possível protocolar.', 'negative');
                  return;
                }
                soundEngine.click();
                setGameState(res.next);
                saveGame(res.next);
                pushToast(res.message || 'Ação protocolada!', 'info');
              }}
              onResolveLawsuit={(caseId, mode) => {
                const res = resolveLawsuitAction(stateRef.current, caseId, mode);
                if (!res.ok) {
                  soundEngine.error();
                  pushToast(res.error || 'Falha ao resolver processo.', 'negative');
                  return;
                }
                if (res.won) {
                  soundEngine.levelUp();
                  sceneRef.current?.spawnUpgradeBurst(undefined, '#16A34A');
                  sceneRef.current?.addPopup3D('Sentença Favorável!', '#16A34A');
                } else {
                  soundEngine.error();
                }
                setGameState(res.next);
                saveGame(res.next);
                pushToast(res.message || 'Processo encerrado.', res.won ? 'positive' : 'negative');
              }}
              onRefreshLawsuitOpps={() => {
                soundEngine.click();
                setGameState((prev) => {
                  const res = refreshLawsuitOpportunitiesAction(prev);
                  saveGame(res.next);
                  return res.next;
                });
                pushToast('Novas ações jurídicas mapeadas!', 'info');
              }}
              onTriggerActivity={(activityId: OfficeActivityId) => {
                const res = triggerOfficeActivityAction(stateRef.current, activityId);
                if (!res.ok) {
                  soundEngine.error();
                  pushToast(res.error || 'Evento indisponível.', 'negative');
                  return;
                }
                soundEngine.levelUp();
                sceneRef.current?.spawnUpgradeBurst(undefined, '#7C3AED');
                sceneRef.current?.addPopup3D('EVENTO NO ESCRITÓRIO!', '#7C3AED');
                setGameState(res.next);
                saveGame(res.next);
                pushToast(res.message || 'Evento realizado!', 'level');
              }}
              onBuyStock={(rivalId, shares) => {
                const res = buyStockAction(stateRef.current, rivalId, shares);
                if (!res.ok) {
                  soundEngine.error();
                  pushToast(res.error || 'Ordem recusada.', 'negative');
                  return;
                }
                soundEngine.click();
                setGameState(res.next);
                saveGame(res.next);
                pushToast(res.message || 'Compra executada!', 'positive');
              }}
              onSellStock={(rivalId, shares) => {
                const res = sellStockAction(stateRef.current, rivalId, shares);
                if (!res.ok) {
                  soundEngine.error();
                  pushToast(res.error || 'Venda recusada.', 'negative');
                  return;
                }
                soundEngine.loan();
                setGameState(res.next);
                saveGame(res.next);
                pushToast(res.message || 'Venda executada!', 'info');
              }}
            />
          )}
        </>
      )}
    </div>
  );
}
