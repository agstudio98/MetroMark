/**
 * @file components/FloatingSupport.tsx
 * @description Integrated support widget with state machine for multi-step inquiries.
 * 
 * SOLID Principles:
 * - Single Responsibility Principle (SRP): Manages the entire support lifecycle: 
 *   category selection, solution display, and history tracking.
 * 
 * CLEAN CODE:
 * - State Machine: Uses a 'step' based state to manage complex UI transitions 
 *   linearly and predictably.
 * - Sub-rendering: Breaks down complex UI into manageable render methods 
 *   (renderStep1, renderStep2, etc.) for better maintainability.
 */

import { Component } from 'react';
import { withHooks } from '../utils/withHooks';
import type { WithHooksProps } from '../utils/withHooks';
import { 
  MessageSquare, X, History, Search, 
  ShieldAlert, Truck, CreditCard, Box, HelpCircle,
  ChevronLeft, ChevronRight, ClipboardList, Info, 
  ArrowLeft, RefreshCcw
} from 'lucide-react';
import { API_BASE_URL } from '../api';

interface SupportItem {
  _id: string;
  message: string;
  label: 'billing' | 'delivery' | 'technical' | 'product' | 'other';
  subLabel: string;
  status: 'open' | 'in-progress' | 'resolved';
  createdAt: string;
}

interface State {
  isOpen: boolean;
  activeTab: 'new' | 'history';
  step: 1 | 2 | 3;
  selectedLabel: 'billing' | 'delivery' | 'technical' | 'product' | 'other' | '';
  selectedSubLabel: string;
  history: SupportItem[];
  searchTerm: string;
}

class FloatingSupportComponent extends Component<WithHooksProps, State> {
  state: State = {
    isOpen: false,
    activeTab: 'new',
    step: 1,
    selectedLabel: '',
    selectedSubLabel: '',
    history: [],
    searchTerm: ''
  };

  // CLEAN CODE: Centralized configuration for support categories
  subLabels: Record<string, string[]> = {
    billing: ['payment_failed', 'refund_request', 'invoice_issue'],
    delivery: ['delay', 'wrong_address', 'damaged_product'],
    technical: ['login_issue', 'app_crash', 'bug_report'],
    product: ['stock_query', 'price_error', 'detail_info'],
    other: ['suggestion', 'general_query']
  };

  componentDidUpdate(_prevProps: WithHooksProps, prevState: State) {
    // Side Effect: Fetch history only when opening the panel
    if (!prevState.isOpen && this.state.isOpen) {
      this.fetchHistory();
    }
  }

  // --- API INTERACTION ---
  fetchHistory = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/support`);
      const resData = await response.json();
      if (response.ok) {
        this.setState({ history: resData.data });
      }
    } catch (error) {
      console.error('Error fetching history:', error);
    }
  };

  getLabelIcon = (label: string) => {
    switch (label) {
      case 'billing': return <CreditCard size={18} />;
      case 'delivery': return <Truck size={18} />;
      case 'technical': return <ShieldAlert size={18} />;
      case 'product': return <Box size={18} />;
      default: return <HelpCircle size={18} />;
    }
  };

  // --- SUB-RENDERERS (SRP within UI) ---
  renderStep1 = () => {
    const { t } = this.props;
    const { selectedLabel } = this.state;
    const labels = ['billing', 'delivery', 'technical', 'product', 'other'];

    return (
      <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
        <div className="flex items-center justify-between">
          <label className="text-[10px] font-black uppercase tracking-[0.2em] text-[var(--primary)]">{t('support.select_label')}</label>
          <span className="text-[9px] font-mono opacity-40">{t('support.step', { step: 1 })}</span>
        </div>
        <div className="grid grid-cols-1 gap-3">
          {labels.map(label => (
            <button
              key={label}
              onClick={() => this.setState({ selectedLabel: label as any, step: 2 })}
              className={`flex items-center justify-between p-5 glass border-l-4 transition-all group ${selectedLabel === label ? 'border-[var(--primary)] bg-[var(--primary)]/5 translate-x-2' : 'border-transparent hover:border-[var(--primary)]/50 hover:translate-x-2'}`}
            >
              <div className="flex items-center gap-4">
                <div className={`p-2 rounded-lg transition-colors ${selectedLabel === label ? 'bg-[var(--primary)] text-white' : 'bg-white/5 group-hover:bg-[var(--primary)]/10'}`}>
                  {this.getLabelIcon(label)}
                </div>
                <span className="text-[10px] font-black uppercase tracking-widest">{t(`support.labels.${label}`)}</span>
              </div>
              <ChevronRight size={14} className="opacity-20 group-hover:opacity-100 transition-opacity" />
            </button>
          ))}
        </div>
      </div>
    );
  };

  renderStep2 = () => {
    const { t } = this.props;
    const { selectedLabel, selectedSubLabel } = this.state;
    if (!selectedLabel) return null;

    return (
      <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
        <div className="flex items-center justify-between">
          <button onClick={() => this.setState({ step: 1 })} className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-[var(--primary)] hover:opacity-70 transition-opacity">
            <ChevronLeft size={14} /> {t('support.labels.' + selectedLabel)}
          </button>
          <span className="text-[9px] font-mono opacity-40">{t('support.step', { step: 2 })}</span>
        </div>
        <div className="grid grid-cols-1 gap-3">
          {this.subLabels[selectedLabel].map(sub => (
            <button
              key={sub}
              onClick={() => this.setState({ selectedSubLabel: sub, step: 3 })}
              className={`flex items-center justify-between p-5 glass border-l-4 transition-all group ${selectedSubLabel === sub ? 'border-[var(--primary)] bg-[var(--primary)]/5 translate-x-2' : 'border-transparent hover:border-[var(--primary)]/50 hover:translate-x-2'}`}
            >
              <span className="text-[10px] font-bold uppercase tracking-widest">{t(`support.subLabels.${selectedLabel}.${sub}`)}</span>
              <ChevronRight size={14} className="opacity-20 group-hover:opacity-100 transition-opacity" />
            </button>
          ))}
        </div>
      </div>
    );
  };

  renderStep3 = () => {
    const { t } = this.props;
    const { selectedLabel, selectedSubLabel } = this.state;
    if (!selectedLabel || !selectedSubLabel) return null;

    return (
      <div className="space-y-8 animate-in fade-in slide-in-from-bottom-10 duration-700">
        <button onClick={() => this.setState({ step: 2 })} className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-[var(--primary)] hover:opacity-70 transition-opacity">
          <ArrowLeft size={14} /> {t(`support.subLabels.${selectedLabel}.${selectedSubLabel}`)}
        </button>

        <div className="glass p-8 border-l-4 border-[var(--primary)] relative overflow-hidden">
          <div className="absolute top-0 right-0 p-2 opacity-5 pointer-events-none">
            <Info size={100} />
          </div>
          
          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-[var(--primary)]/10 text-[var(--primary)] rounded-lg">
                <Info size={20} />
              </div>
              <h4 className="text-sm font-black uppercase tracking-widest">{t('support.info_title')}</h4>
            </div>
            
            <p className="text-xs font-mono leading-relaxed opacity-80 mb-10">
              {t(`support.solutions.${selectedLabel}.${selectedSubLabel}`)}
            </p>

            <button 
              onClick={() => this.setState({ step: 1, selectedLabel: '', selectedSubLabel: '' })}
              className="group flex items-center gap-3 text-[10px] font-black uppercase tracking-[0.2em] text-[var(--primary)] hover:translate-x-2 transition-transform"
            >
              <RefreshCcw size={14} className="group-hover:rotate-180 transition-transform duration-500" />
              {t('support.send_ticket')}
            </button>
          </div>
        </div>
      </div>
    );
  };

  render() {
    const { isOpen, activeTab, history, searchTerm, step } = this.state;
    const { t } = this.props;

    const filteredHistory = history.filter(item => 
      item.message.toLowerCase().includes(searchTerm.toLowerCase()) || 
      item.label.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
      <>
        {/* Floating Button */}
        <button 
          onClick={() => this.setState({ isOpen: !isOpen })}
          className={`fixed bottom-8 right-8 w-16 h-16 rounded-full bg-[var(--primary)] text-white shadow-metro-xl z-[60] flex items-center justify-center transition-all hover:scale-110 active:scale-90 ${isOpen ? 'rotate-90 bg-[var(--text-primary)]' : ''}`}
        >
          {isOpen ? <X size={28} /> : <MessageSquare size={28} />}
        </button>

        {/* Support Panel */}
        <div className={`fixed bottom-28 right-8 w-[450px] h-[700px] glass shadow-metro-2xl z-[60] flex flex-col overflow-hidden transition-all duration-500 origin-bottom-right ${isOpen ? 'scale-100 opacity-100 translate-y-0' : 'scale-0 opacity-0 translate-y-10 pointer-events-none'}`}>
          {/* Header - Elite Asymmetric */}
          <div className="p-10 bg-[var(--primary)] text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-10 pointer-events-none">
              <ClipboardList size={150} className="rotate-12 translate-x-10 -translate-y-10" />
            </div>
            <div className="relative z-10">
              <div className="flex justify-between items-start mb-8">
                <div>
                  <h3 className="text-3xl font-black italic tracking-tighter uppercase leading-none">MetroSupport</h3>
                  <div className="flex items-center gap-2 mt-3">
                    <div className="w-8 h-[2px] bg-white/40"></div>
                    <p className="text-[9px] font-mono uppercase tracking-[0.4em] opacity-80">{t('support.assistant')}</p>
                  </div>
                </div>
              </div>
              
              <div className="flex gap-2 glass bg-white/10 p-1 self-start w-fit">
                <button 
                  onClick={() => this.setState({ activeTab: 'new' })}
                  className={`px-6 py-2 text-[10px] font-black uppercase tracking-widest transition-all ${activeTab === 'new' ? 'bg-white text-[var(--primary)] shadow-lg' : 'hover:bg-white/10'}`}
                >
                  {t('support.chat')}
                </button>
                <button 
                  onClick={() => this.setState({ activeTab: 'history' })}
                  className={`px-6 py-2 text-[10px] font-black uppercase tracking-widest transition-all ${activeTab === 'history' ? 'bg-white text-[var(--primary)] shadow-lg' : 'hover:bg-white/10'}`}
                >
                  {t('support.history')}
                </button>
              </div>
            </div>
          </div>

          {/* Content Area */}
          <div className="flex-grow overflow-y-auto p-10 space-y-8 scrollbar-hide">
            {activeTab === 'new' ? (
              <>
                {step === 1 && this.renderStep1()}
                {step === 2 && this.renderStep2()}
                {step === 3 && this.renderStep3()}
              </>
            ) : (
              <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-500">
                <div className="relative group">
                  <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--primary)]" />
                  <input 
                    type="text" 
                    placeholder={t('support.search_placeholder')}
                    value={searchTerm}
                    onChange={(e) => this.setState({ searchTerm: e.target.value })}
                    className="w-full bg-white/5 border-b-2 border-white/10 p-4 pl-12 text-[10px] font-mono uppercase outline-none focus:border-[var(--primary)] transition-all"
                  />
                </div>
                
                <div className="space-y-6">
                  {history.length > 0 ? history.filter(item => 
                    item.label.toLowerCase().includes(searchTerm.toLowerCase()) ||
                    item.message.toLowerCase().includes(searchTerm.toLowerCase())
                  ).map((item) => (
                    <div key={item._id} className="p-8 glass border-l-4 border-[var(--primary)] relative group transition-transform hover:translate-x-2 opacity-60">
                      <div className="flex justify-between items-start mb-4">
                        <div className="flex items-center gap-2 text-[var(--primary)]">
                          {this.getLabelIcon(item.label)}
                          <span className="text-[9px] font-black uppercase tracking-widest">{t(`support.labels.${item.label}`)}</span>
                        </div>
                      </div>
                      <p className="text-xs font-mono opacity-80 line-clamp-2">{item.message}</p>
                    </div>
                  )) : (
                    <div className="text-center py-20 opacity-20">
                      <ClipboardList size={48} className="mx-auto mb-4" />
                      <p className="font-mono text-[10px] uppercase tracking-[0.2em]">{t('support.empty_chat')}</p>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </>
    );
  }
}

export const FloatingSupport = withHooks(FloatingSupportComponent);
