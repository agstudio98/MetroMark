/**
 * @file pages/User.tsx
 * @description Integrated user management hub (Profile, Security, Payments).
 * 
 * SOLID Principles:
 * - Single Responsibility Principle (SRP): Centralizes all user-centric 
 *   frontend operations, including authentication, profile updates, and payment linking.
 * 
 * CLEAN CODE:
 * - State Partitioning: Clearly separates login data, password data, and 
 *   payment data to avoid cross-contamination.
 * - Dynamic Sections: Uses a tab-based system (Info, Security, Payments) to 
 *   keep the UI focused and reduce cognitive load.
 */

import { Component, type FormEvent, type ChangeEvent } from 'react';
import { withHooks } from '../utils/withHooks';
import type { WithHooksProps } from '../utils/withHooks';
import { 
  User as UserIcon, Lock, Mail, Shield, CreditCard, 
  LogOut, MapPin, Plus, Trash2, Save, Key, Camera,
  Settings, Zap, ShieldCheck, CreditCard as CardIcon, Edit3,
  Globe
} from 'lucide-react';
import { GoogleLogin } from '@react-oauth/google';
import { API_BASE_URL } from '../api';

interface State {
  isLoginMode: boolean;
  isLoading: boolean;
  activeSection: 'info' | 'security' | 'payments';
  loginData: { email: string; password: string };
  passwordData: { current: string; new: string; confirm: string };
  newCard: { type: string; lastFour: string; expiryDate: string; cardHolder: string };
}

class UserComponent extends Component<WithHooksProps, State> {
  state: State = {
    isLoginMode: true,
    isLoading: false,
    activeSection: 'info',
    loginData: { email: '', password: '' },
    passwordData: { current: '', new: '', confirm: '' },
    newCard: { type: 'Visa', lastFour: '', expiryDate: '', cardHolder: '' }
  };

  fileInputRef: HTMLInputElement | null = null;

  handleGoogleSuccess = async (credentialResponse: any) => {
    const { showDialog, userContext, t } = this.props;
    this.setState({ isLoading: true });

    try {
      const response = await fetch(`${API_BASE_URL}/auth/google`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ idToken: credentialResponse.credential })
      });
      
      const resData = await response.json();
      if (response.ok) {
        const userData = resData.data.user;
        if (resData.data.token) {
           localStorage.setItem('metromark_token', resData.data.token);
        }
        userContext.login(userData);
        showDialog('success', t('user.dialogs.welcome'), `${userData.name}!`);
      } else {
        showDialog('error', 'Error', resData.message || 'Google Login failed');
      }
    } catch (error) {
      showDialog('error', 'Error', t('user.dialogs.error_connection'));
    } finally {
      this.setState({ isLoading: false });
    }
  };

  handleLogin = async (e: FormEvent) => {
    e.preventDefault();
    const { isLoginMode, loginData } = this.state;
    const { showDialog, userContext, t } = this.props;

    if (!isLoginMode) {
      if (!loginData.email.toLowerCase().endsWith('@gmail.com')) {
        return showDialog('error', 'Error', t('user.dialogs.error_gmail'));
      }
      const passwordRegex = /^(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*(),.?":{}|<>])[A-Za-z\d!@#$%^&*(),.?":{}|<>]{8,}$/;
      if (!passwordRegex.test(loginData.password)) {
        return showDialog('error', 'Error', t('user.dialogs.error_password'));
      }
    }

    this.setState({ isLoading: true });
    try {
      const endpoint = isLoginMode ? 'login' : 'register';
      const response = await fetch(`${API_BASE_URL}/users/${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(isLoginMode ? loginData : { 
          name: loginData.email.split('@')[0],
          ...loginData 
        })
      });
      const resData = await response.json();
      if (response.ok) {
        const userData = resData.data;
        userContext.login(userData);
        showDialog('success', t('user.dialogs.welcome'), `${userData.name}!`);
      } else {
        showDialog('error', 'Error', resData.message || 'Error');
      }
    } catch (error) {
      showDialog('error', 'Error', t('user.dialogs.error_connection'));
    } finally {
      this.setState({ isLoading: false });
    }
  };

  handleUpdateProfile = async (updatedData?: any) => {
    const { userContext, showDialog, t } = this.props;
    const { userData, updateUserData } = userContext;
    if (!userData && !updatedData) return;

    const dataToSend = updatedData || userData;

    this.setState({ isLoading: true });
    try {
      const response = await fetch(`${API_BASE_URL}/users/${dataToSend._id}/profile`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(dataToSend)
      });
      const resData = await response.json();
      if (response.ok) {
        updateUserData(resData.data);
        if (!updatedData) showDialog('success', t('user.dialogs.profile_updated'), t('user.dialogs.profile_updated_msg'));
      }
    } catch (error) {
      showDialog('error', 'Error', 'Error');
    } finally {
      this.setState({ isLoading: false });
    }
  };

  handleImageChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        const { userContext } = this.props;
        if (userContext.userData) {
          const updatedUser = {
            ...userContext.userData,
            profileImage: base64String
          };
          userContext.updateUserData(updatedUser);
          // Pass the updated user object directly to the update function
          this.handleUpdateProfile(updatedUser);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  handleChangePassword = async (e: FormEvent) => {
    e.preventDefault();
    const { userContext, showDialog, t } = this.props;
    const { current, new: newPass, confirm } = this.state.passwordData;
    if (newPass !== confirm) return showDialog('error', 'Error', 'Passwords mismatch');
    
    this.setState({ isLoading: true });
    try {
      const response = await fetch(`${API_BASE_URL}/users/${userContext.userData?._id}/password`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ currentPassword: current, newPassword: newPass })
      });
      if (response.ok) {
        showDialog('success', t('user.dialogs.password_updated'), t('user.dialogs.password_updated_msg'));
        this.setState({ passwordData: { current: '', new: '', confirm: '' } });
      }
    } catch (error) {
      showDialog('error', 'Error', 'Error');
    } finally {
      this.setState({ isLoading: false });
    }
  };

  handleAddCard = async (e: FormEvent) => {
    e.preventDefault();
    const { userContext, showDialog, t } = this.props;
    this.setState({ isLoading: true });
    try {
      const response = await fetch(`${API_BASE_URL}/users/${userContext.userData?._id}/payment-methods`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(this.state.newCard)
      });
      const resData = await response.json();
      if (response.ok) {
        userContext.updateUserData(resData.data);
        this.setState({ newCard: { type: 'Visa', lastFour: '', expiryDate: '', cardHolder: '' } });
        showDialog('success', t('user.dialogs.card_added'), t('user.dialogs.card_added_msg'));
      }
    } catch (error) {
      showDialog('error', 'Error', 'Error');
    } finally {
      this.setState({ isLoading: false });
    }
  };

  handleRemoveCard = (methodId: string) => {
    const { userContext, showDialog, t } = this.props;
    showDialog('confirm', t('user.dialogs.confirm_delete'), t('user.dialogs.confirm_delete_msg'), async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/users/${userContext.userData?._id}/payment-methods/${methodId}`, {
          method: 'DELETE'
        });
        const resData = await response.json();
        if (response.ok) userContext.updateUserData(resData.data);
      } catch (error) {
        showDialog('error', 'Error', 'Error');
      }
    });
  };

  render() {
    const { userContext, t } = this.props;
    const { isLoggedIn, userData, logout } = userContext;
    const { isLoginMode, isLoading, activeSection } = this.state;

    if (!isLoggedIn) {
      return (
        <div className="container mx-auto px-6 py-32 min-h-screen flex items-center justify-center">
          <div className="w-full max-w-md glass p-12 shadow-metro-2xl relative">
            <div className="absolute -top-10 -left-10 w-32 h-32 bg-[var(--primary)] opacity-10 rounded-full blur-3xl"></div>
            <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-[var(--primary)] opacity-10 rounded-full blur-3xl"></div>
            
            <h1 className="text-5xl font-black italic tracking-tighter uppercase mb-10 text-center leading-none">
              {isLoginMode ? t('user.login') : t('user.register').split(' ')[0]} <br/>
              <span className="gradient-text">{!isLoginMode && t('user.register').split(' ').slice(1).join(' ')}</span>
            </h1>
            
            <form onSubmit={this.handleLogin} className="space-y-6 font-mono">
              <div className="relative group">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--primary)] transition-transform group-focus-within:scale-110" size={18} />
                <input 
                  type="email" required
                  className="w-full bg-white/5 border border-white/10 p-5 pl-14 text-sm outline-none focus:border-[var(--primary)] transition-all" 
                  placeholder={t('user.form.email').toUpperCase()}
                  onChange={(e) => this.setState({ loginData: { ...this.state.loginData, email: e.target.value } })}
                />
              </div>
              <div className="relative group">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--primary)] transition-transform group-focus-within:scale-110" size={18} />
                <input 
                  type="password" required
                  className="w-full bg-white/5 border border-white/10 p-5 pl-14 text-sm outline-none focus:border-[var(--primary)] transition-all" 
                  placeholder="PASSWORD"
                  onChange={(e) => this.setState({ loginData: { ...this.state.loginData, password: e.target.value } })}
                />
              </div>
              <button disabled={isLoading} className="w-full bg-[var(--text-primary)] text-[var(--bg-color)] py-5 font-black italic uppercase tracking-tighter hover:bg-[var(--primary)] hover:text-white transition-all shadow-metro-lg active:scale-95">
                {isLoading ? t('user.form.saving').toUpperCase() : (isLoginMode ? t('user.login').toUpperCase() : t('user.register').toUpperCase())}
              </button>

              {isLoginMode && (
                <div className="pt-4 flex flex-col items-center gap-4">
                  <div className="flex items-center gap-4 w-full">
                    <div className="h-[1px] bg-white/10 flex-grow"></div>
                    <span className="text-[9px] font-mono opacity-40 uppercase tracking-widest">O ACCEDER CON</span>
                    <div className="h-[1px] bg-white/10 flex-grow"></div>
                  </div>
                  
                  <div className="w-full flex justify-center glass p-2 hover:bg-white/5 transition-all">
                    <GoogleLogin 
                      onSuccess={this.handleGoogleSuccess}
                      onError={() => {
                        this.props.showDialog('error', 'Error', 'Google Login Error');
                      }}
                      theme="filled_black"
                      shape="square"
                      size="large"
                      width="100%"
                    />
                  </div>
                </div>
              )}
            </form>
            
            <p className="mt-10 text-center text-[11px] font-mono uppercase tracking-widest opacity-60">
              {isLoginMode ? (
                <span>{t('user.register')}? <button className="text-[var(--primary)] font-bold hover:underline" onClick={() => this.setState({ isLoginMode: false })}>{t('user.register').toUpperCase()}</button></span>
              ) : (
                <span>{t('user.login')}? <button className="text-[var(--primary)] font-bold hover:underline" onClick={() => this.setState({ isLoginMode: true })}>{t('user.login').toUpperCase()}</button></span>
              )}
            </p>
          </div>
        </div>
      );
    }

    return (
      <div className="container mx-auto px-6 py-32 min-h-screen">
        {/* Header - Asymmetric */}
        <div className="flex flex-col md:flex-row justify-between items-end gap-8 mb-20 relative">
          <div className="relative z-10">
            <h1 className="text-7xl font-black italic tracking-tighter uppercase leading-[0.8]">
              {t('user.gestor').split(' ')[0]} <br/>
              <span className="gradient-text">{t('user.gestor').split(' ').slice(1).join(' ')}</span>
            </h1>
            <div className="flex items-center gap-3 mt-6 font-mono text-[10px] uppercase tracking-[0.3em] opacity-50">
              <Zap size={14} className="text-[var(--primary)]" />
              {t('user.premium')}
            </div>
          </div>
          
          <div className="relative group md:mb-4">
            <div className="w-40 h-40 bg-[var(--bg-elevated)] border-2 border-[var(--primary)] shadow-metro-xl overflow-hidden relative group transition-transform hover:scale-105 duration-500">
               {userData?.profileImage ? (
                  <img src={userData.profileImage} alt={userData.name} className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-[var(--primary)] opacity-20">
                    <UserIcon size={80} />
                  </div>
                )}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center cursor-pointer" onClick={() => this.fileInputRef?.click()}>
                  <Camera size={32} className="text-white animate-pulse" />
                </div>
            </div>
            <input 
              type="file" 
              ref={el => this.fileInputRef = el}
              className="hidden" 
              accept="image/*"
              onChange={this.handleImageChange}
            />
            <div className="absolute -bottom-4 -right-4 glass p-3 shadow-metro-lg">
              <Edit3 size={16} className="text-[var(--primary)]" />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          {/* Sidebar Navigation - Asymmetric Placement */}
          <div className="lg:col-span-3 space-y-6 lg:sticky lg:top-32">
            <nav className="flex flex-col gap-3 font-mono text-[11px] font-black uppercase tracking-widest">
              <button 
                onClick={() => this.setState({ activeSection: 'info' })}
                className={`group flex items-center justify-between p-6 transition-all border-b-2 ${activeSection === 'info' ? 'bg-[var(--primary)] text-white border-white/20 translate-x-4 shadow-metro-lg' : 'glass border-transparent hover:border-[var(--primary)] hover:translate-x-2'}`}
              >
                <div className="flex items-center gap-4">
                  <Settings size={18} />
                  {t('user.sections.info')}
                </div>
                <span className={`transition-transform ${activeSection === 'info' ? 'translate-x-0' : '-translate-x-2 opacity-0 group-hover:opacity-100 group-hover:translate-x-0'}`}>→</span>
              </button>
              
              <button 
                onClick={() => this.setState({ activeSection: 'security' })}
                className={`group flex items-center justify-between p-6 transition-all border-b-2 ${activeSection === 'security' ? 'bg-[var(--primary)] text-white border-white/20 translate-x-4 shadow-metro-lg' : 'glass border-transparent hover:border-[var(--primary)] hover:translate-x-2'}`}
              >
                <div className="flex items-center gap-4">
                  <ShieldCheck size={18} />
                  {t('user.sections.security')}
                </div>
                <span className={`transition-transform ${activeSection === 'security' ? 'translate-x-0' : '-translate-x-2 opacity-0 group-hover:opacity-100 group-hover:translate-x-0'}`}>→</span>
              </button>

              <button 
                onClick={() => this.setState({ activeSection: 'payments' })}
                className={`group flex items-center justify-between p-6 transition-all border-b-2 ${activeSection === 'payments' ? 'bg-[var(--primary)] text-white border-white/20 translate-x-4 shadow-metro-lg' : 'glass border-transparent hover:border-[var(--primary)] hover:translate-x-2'}`}
              >
                <div className="flex items-center gap-4">
                  <CardIcon size={18} />
                  {t('user.sections.payments')}
                </div>
                <span className={`transition-transform ${activeSection === 'payments' ? 'translate-x-0' : '-translate-x-2 opacity-0 group-hover:opacity-100 group-hover:translate-x-0'}`}>→</span>
              </button>

              <button 
                onClick={logout}
                className="flex items-center gap-4 p-6 glass hover:bg-red-500 hover:text-white transition-all mt-10 opacity-70 hover:opacity-100"
              >
                <LogOut size={18} />
                {t('user.form.logout')}
              </button>
            </nav>
          </div>

          {/* Main Workspace - Asymmetric Cards */}
          <div className="lg:col-span-9 relative">
            <div className="absolute top-0 right-0 w-full h-full border-t border-r border-white/5 -z-10 translate-x-8 -translate-y-8"></div>
            
            <div className="glass p-12 shadow-metro-2xl min-h-[600px] relative overflow-hidden">
               {/* Decorative background element */}
               <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none select-none">
                 <span className="text-[120px] font-black italic uppercase tracking-tighter leading-none">METRO</span>
               </div>

              {/* Personal Info Section */}
              {activeSection === 'info' && (
                <div className="animate-in fade-in slide-in-from-right-10 duration-700">
                  <div className="flex items-center gap-4 mb-12">
                    <div className="w-12 h-2 bg-[var(--primary)]"></div>
                    <h3 className="text-4xl font-black italic tracking-tighter uppercase gradient-text">{t('user.sections.info')}</h3>
                  </div>
                  
                  <form onSubmit={this.handleUpdateProfile} className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10 font-mono">
                    <div className="space-y-8">
                      <div className="group">
                        <label className="block text-[10px] uppercase tracking-[0.3em] text-[var(--primary)] font-bold mb-3">{t('user.form.name')}</label>
                        <input 
                          value={userData?.name}
                          onChange={(e) => userContext.updateUserData({ ...userData!, name: e.target.value })}
                          className="w-full bg-white/5 border-b-2 border-white/10 p-4 text-sm outline-none focus:border-[var(--primary)] transition-all group-hover:bg-white/[0.02]" 
                        />
                      </div>
                      <div className="group">
                        <label className="block text-[10px] uppercase tracking-[0.3em] text-[var(--primary)] font-bold mb-3">{t('user.form.email')}</label>
                        <input 
                          value={userData?.email}
                          onChange={(e) => userContext.updateUserData({ ...userData!, email: e.target.value })}
                          className="w-full bg-white/5 border-b-2 border-white/10 p-4 text-sm outline-none focus:border-[var(--primary)] transition-all group-hover:bg-white/[0.02]" 
                        />
                      </div>
                    </div>
                    
                    <div className="space-y-8">
                      <div className="group">
                        <label className="block text-[10px] uppercase tracking-[0.3em] text-[var(--primary)] font-bold mb-3">{t('user.form.address')}</label>
                        <div className="relative">
                          <MapPin className="absolute left-0 top-1/2 -translate-y-1/2 text-[var(--primary)]" size={18} />
                          <input 
                            placeholder={t('user.form.street')}
                            value={userData?.address.street}
                            onChange={(e) => userContext.updateUserData({ ...userData!, address: { ...userData!.address, street: e.target.value } })}
                            className="w-full bg-white/5 border-b-2 border-white/10 p-4 pl-10 text-sm outline-none focus:border-[var(--primary)] transition-all group-hover:bg-white/[0.02]" 
                          />
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-8">
                        <div className="group">
                          <input 
                            placeholder={t('user.form.city')}
                            value={userData?.address.city}
                            onChange={(e) => userContext.updateUserData({ ...userData!, address: { ...userData!.address, city: e.target.value } })}
                            className="w-full bg-white/5 border-b-2 border-white/10 p-4 text-sm outline-none focus:border-[var(--primary)] transition-all group-hover:bg-white/[0.02]" 
                          />
                        </div>
                        <div className="group">
                          <input 
                            placeholder={t('user.form.zip')}
                            value={userData?.address.zipCode}
                            onChange={(e) => userContext.updateUserData({ ...userData!, address: { ...userData!.address, zipCode: e.target.value } })}
                            className="w-full bg-white/5 border-b-2 border-white/10 p-4 text-sm outline-none focus:border-[var(--primary)] transition-all group-hover:bg-white/[0.02]" 
                          />
                        </div>
                      </div>
                    </div>
                    
                    <div className="md:col-span-2 pt-12">
                      <button disabled={isLoading} className="group flex items-center gap-5 bg-[var(--primary)] text-white px-12 py-5 font-black italic uppercase tracking-tighter hover:scale-105 active:scale-95 shadow-metro-lg transition-all">
                        <Save size={20} className="group-hover:rotate-12 transition-transform" /> 
                        {isLoading ? t('user.form.saving') : t('user.form.save')}
                      </button>
                    </div>
                  </form>
                </div>
              )}

              {/* Security Section */}
              {activeSection === 'security' && (
                <div className="animate-in fade-in slide-in-from-right-10 duration-700 max-w-2xl">
                   <div className="flex items-center gap-4 mb-12">
                    <div className="w-12 h-2 bg-[var(--primary)]"></div>
                    <h3 className="text-4xl font-black italic tracking-tighter uppercase gradient-text">{t('user.sections.security')}</h3>
                  </div>
                  
                  <form onSubmit={this.handleChangePassword} className="space-y-10 font-mono">
                    <div className="group">
                      <label className="block text-[10px] uppercase tracking-[0.3em] text-[var(--primary)] font-bold mb-3">{t('user.form.current_password')}</label>
                      <input 
                        type="password" required
                        value={this.state.passwordData.current}
                        onChange={(e) => this.setState({ passwordData: { ...this.state.passwordData, current: e.target.value } })}
                        className="w-full bg-white/5 border-b-2 border-white/10 p-4 text-sm outline-none focus:border-[var(--primary)] transition-all" 
                      />
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                      <div className="group">
                        <label className="block text-[10px] uppercase tracking-[0.3em] text-[var(--primary)] font-bold mb-3">{t('user.form.new_password')}</label>
                        <input 
                          type="password" required
                          value={this.state.passwordData.new}
                          onChange={(e) => this.setState({ passwordData: { ...this.state.passwordData, new: e.target.value } })}
                          className="w-full bg-white/5 border-b-2 border-white/10 p-4 text-sm outline-none focus:border-[var(--primary)] transition-all" 
                        />
                      </div>
                      <div className="group">
                        <label className="block text-[10px] uppercase tracking-[0.3em] text-[var(--primary)] font-bold mb-3">{t('user.form.confirm_password')}</label>
                        <input 
                          type="password" required
                          value={this.state.passwordData.confirm}
                          onChange={(e) => this.setState({ passwordData: { ...this.state.passwordData, confirm: e.target.value } })}
                          className="w-full bg-white/5 border-b-2 border-white/10 p-4 text-sm outline-none focus:border-[var(--primary)] transition-all" 
                        />
                      </div>
                    </div>
                    <button disabled={isLoading} className="flex items-center gap-5 bg-[var(--text-primary)] text-[var(--bg-color)] px-12 py-5 font-black italic uppercase tracking-tighter hover:bg-[var(--primary)] hover:text-white transition-all shadow-metro-lg mt-12 active:scale-95">
                      <Key size={20} /> 
                      {isLoading ? t('user.form.updating') : t('user.form.update_password')}
                    </button>
                  </form>
                </div>
              )}

              {/* Payments Section */}
              {activeSection === 'payments' && (
                <div className="animate-in fade-in slide-in-from-right-10 duration-700">
                  <div className="flex items-center gap-4 mb-12">
                    <div className="w-12 h-2 bg-[var(--primary)]"></div>
                    <h3 className="text-4xl font-black italic tracking-tighter uppercase gradient-text">{t('user.sections.payments')}</h3>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
                    {userData?.paymentMethods.map((card, index) => (
                      <div key={card._id} className={`glass p-8 border-l-4 border-[var(--primary)] relative group overflow-hidden ${index % 2 !== 0 ? 'md:translate-y-8' : ''}`}>
                        <div className="absolute top-0 right-0 p-2 opacity-5 pointer-events-none">
                          <CardIcon size={100} />
                        </div>
                        <button 
                          onClick={() => this.handleRemoveCard(card._id!)}
                          className="absolute top-6 right-6 text-red-400 opacity-0 group-hover:opacity-100 transition-opacity hover:scale-125"
                        >
                          <Trash2 size={20} />
                        </button>
                        <div className="flex justify-between items-start mb-10">
                           <Zap size={32} className="text-[var(--primary)]" />
                           <span className="font-mono text-2xl font-black italic tracking-tighter">**** {card.lastFour}</span>
                        </div>
                        <div className="space-y-1">
                          <p className="font-mono text-[10px] uppercase tracking-[0.2em] opacity-40">{t('user.form.card_holder')}</p>
                          <p className="font-mono text-xs font-bold uppercase">{card.cardHolder}</p>
                        </div>
                        <div className="mt-6 pt-4 border-t border-white/5 flex justify-between items-center">
                          <p className="font-mono text-[10px] uppercase tracking-widest">{card.type}</p>
                          <p className="font-mono text-[10px] font-bold">{card.expiryDate}</p>
                        </div>
                      </div>
                    ))}
                    
                    <div className="glass p-8 border-2 border-dashed border-white/10 hover:border-[var(--primary)] transition-colors group">
                      <h4 className="text-[11px] font-mono font-black uppercase tracking-[0.3em] mb-10 flex items-center gap-3">
                        <Plus size={18} className="text-[var(--primary)] group-hover:rotate-90 transition-transform" /> 
                        {t('user.form.add_card')}
                      </h4>
                      <form onSubmit={this.handleAddCard} className="space-y-6 font-mono text-xs">
                        <div className="group">
                          <input 
                            placeholder={t('user.form.card_holder')} 
                            required
                            value={this.state.newCard.cardHolder}
                            onChange={(e) => this.setState({ newCard: { ...this.state.newCard, cardHolder: e.target.value } })}
                            className="w-full bg-white/5 border-b border-white/10 p-3 outline-none focus:border-[var(--primary)] transition-all" 
                          />
                        </div>
                        <div className="grid grid-cols-2 gap-6">
                           <input 
                             placeholder={t('user.form.last_four')} 
                             maxLength={4} required
                             value={this.state.newCard.lastFour}
                             onChange={(e) => this.setState({ newCard: { ...this.state.newCard, lastFour: e.target.value } })}
                             className="bg-white/5 border-b border-white/10 p-3 outline-none focus:border-[var(--primary)] transition-all" 
                           />
                           <input 
                             placeholder={t('user.form.expiry')} 
                             required
                             value={this.state.newCard.expiryDate}
                             onChange={(e) => this.setState({ newCard: { ...this.state.newCard, expiryDate: e.target.value } })}
                             className="bg-white/5 border-b border-white/10 p-3 outline-none focus:border-[var(--primary)] transition-all" 
                           />
                        </div>
                        <button disabled={isLoading} className="w-full bg-[var(--text-primary)] text-[var(--bg-color)] py-4 font-black italic uppercase tracking-tighter hover:bg-[var(--primary)] hover:text-white transition-all shadow-metro-md mt-4 active:scale-95">
                          {isLoading ? t('user.form.linking') : t('user.form.link_card')}
                        </button>
                      </form>
                    </div>
                  </div>
                </div>
              )}

            </div>
          </div>
        </div>
      </div>
    );
  }
}

export const User = withHooks(UserComponent);
