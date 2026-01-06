import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { Input } from '../../components/ui/input';
import { Button } from '../../components/ui/button';
import { Label } from '../../components/ui/label';
import { Mail, Lock, Eye, EyeOff, User, CheckCircle2, Phone, ArrowLeft } from 'lucide-react';
import { clearVisitedModules } from '../../App';
import { toast } from 'sonner';

export function Login() {
  const navigate = useNavigate();
  const [isSignup, setIsSignup] = useState(false);
  const [isForgotPassword, setIsForgotPassword] = useState(false);
  
  // Login state
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  // Forgot Password state
  const [forgotPasswordStep, setForgotPasswordStep] = useState<'email' | 'reset'>('email');
  const [resetEmail, setResetEmail] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmNewPassword, setConfirmNewPassword] = useState('');
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmNewPassword, setShowConfirmNewPassword] = useState(false);
  const [isForgotPasswordLoading, setIsForgotPasswordLoading] = useState(false);
  const [forgotPasswordError, setForgotPasswordError] = useState<string | null>(null);
  
  // Signup state
  const [signupData, setSignupData] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
    phoneNumber: '',
  });
  const [showSignupPassword, setShowSignupPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isSignupLoading, setIsSignupLoading] = useState(false);
  const [signupError, setSignupError] = useState<string | null>(null);

  // Mock user data for login (no real API call)
  const MOCK_USER = {
    email: 'admin@indiapost.gov.in',
    password: 'Admin@123',
  };

  // Mock registered users storage (in-memory only)
  const [registeredUsers, setRegisteredUsers] = useState<Array<{
    email: string;
    fullName: string;
    phoneNumber: string;
  }>>([]);

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsLoading(true);

    // Simulate login verification using mock data only
    setTimeout(() => {
      const isValid =
        email.trim().toLowerCase() === MOCK_USER.email.toLowerCase() &&
        password === MOCK_USER.password;

      setIsLoading(false);

      if (isValid) {
        // Clear visited modules so loading screens show again after login
        clearVisitedModules();
        toast.success('Login successful!');
        navigate('/dashboard');
      } else {
        setError('Invalid credentials. Use admin@indiapost.gov.in / Admin@123');
      }
    }, 600);
  };

  const handleSignupSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSignupError(null);

    // Validation
    if (signupData.password !== signupData.confirmPassword) {
      setSignupError('Passwords do not match');
      return;
    }

    if (signupData.password.length < 8) {
      setSignupError('Password must be at least 8 characters long');
      return;
    }

    setIsSignupLoading(true);

    // Simulate signup API call
    setTimeout(() => {
      // Check if user already exists
      const userExists = registeredUsers.some(
        (user) => user.email.toLowerCase() === signupData.email.toLowerCase()
      );

      if (userExists) {
        setSignupError('An account with this email already exists');
        setIsSignupLoading(false);
        return;
      }

      // Register new user (mock storage)
      const newUser = {
        email: signupData.email,
        fullName: signupData.fullName,
        phoneNumber: signupData.phoneNumber,
      };

      setRegisteredUsers([...registeredUsers, newUser]);
      setIsSignupLoading(false);
      
      toast.success('Account created successfully! Please sign in.');
      
      // Switch to login view
      setIsSignup(false);
      setEmail(signupData.email);
      setSignupData({
        fullName: '',
        email: '',
        password: '',
        confirmPassword: '',
        phoneNumber: '',
      });
    }, 1000);
  };

  const handleForgotPasswordEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setForgotPasswordError(null);
    setIsForgotPasswordLoading(true);

    // Simulate email verification
    setTimeout(() => {
      setIsForgotPasswordLoading(false);
      
      // Check if email matches mock user
      if (resetEmail.trim().toLowerCase() === MOCK_USER.email.toLowerCase()) {
        toast.success('Verification successful! Please set your new password.');
        setForgotPasswordStep('reset');
      } else {
        setForgotPasswordError('Email not found. Please enter a valid registered email.');
      }
    }, 1000);
  };

  const handlePasswordReset = async (e: React.FormEvent) => {
    e.preventDefault();
    setForgotPasswordError(null);

    // Validation
    if (newPassword.length < 8) {
      setForgotPasswordError('Password must be at least 8 characters long');
      return;
    }

    if (newPassword !== confirmNewPassword) {
      setForgotPasswordError('Passwords do not match');
      return;
    }

    setIsForgotPasswordLoading(true);

    // Simulate password reset
    setTimeout(() => {
      setIsForgotPasswordLoading(false);
      toast.success('Password reset successfully! Please login with your new password.');
      
      // Switch back to login view after success
      setTimeout(() => {
        setIsForgotPassword(false);
        setForgotPasswordStep('email');
        setResetEmail('');
        setNewPassword('');
        setConfirmNewPassword('');
        setEmail(resetEmail); // Pre-fill email in login form
      }, 1500);
    }, 1000);
  };

  return (
    <>
      <style>{`
        input[type="password"]::-webkit-credentials-auto-fill-button,
        input[type="password"]::-ms-reveal,
        input[type="password"]::-ms-clear {
          display: none !important;
          visibility: hidden !important;
          opacity: 0 !important;
          width: 0 !important;
          height: 0 !important;
        }
      `}</style>
      <div className="min-h-screen w-full bg-[#F4F6FA] flex items-center justify-center p-4 overflow-y-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="w-full max-w-md my-auto"
      >
        <Card className="neuro-card-md border-0 shadow-lg">
          <CardHeader className="text-center space-y-2 pb-3 px-4 pt-4">
            {/* Logo */}
            <div className="flex justify-center">
              <div className="w-12 h-12 rounded-lg bg-linear-to-br from-[#C21807] to-[#F5C518] flex items-center justify-center shadow-md">
                <span className="text-white font-bold text-xl">IP²</span>
              </div>
            </div>
            
            <div className="space-y-1">
              <CardTitle className="text-xl font-semibold text-[#030213]">
                {isForgotPassword 
                  ? (forgotPasswordStep === 'email' ? 'Forgot Password?' : 'Reset Password')
                  : isSignup 
                    ? 'Create Account' 
                    : 'Welcome Back'}
              </CardTitle>
              <CardDescription className="text-[#717182]">
                {isForgotPassword
                  ? (forgotPasswordStep === 'email' 
                      ? 'Enter your email to reset your password'
                      : 'Enter your new password')
                  : isSignup 
                    ? 'Join India Post Intelligent Platform' 
                    : 'Sign in to India Post Intelligent Platform'}
              </CardDescription>
            </div>
          </CardHeader>

          <CardContent className="px-4 pb-4">
            <AnimatePresence mode="wait">
              {isForgotPassword ? (
                forgotPasswordStep === 'email' ? (
                  <motion.form
                    key="forgot-email"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.2 }}
                    onSubmit={handleForgotPasswordEmailSubmit}
                    className="space-y-4"
                  >
                    {/* Email Field */}
                    <div className="space-y-1.5">
                      <Label htmlFor="forgotEmail" className="text-[#030213] font-medium text-sm">
                        Email Address
                      </Label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-[#717182]" />
                        <Input
                          id="forgotEmail"
                          type="email"
                          placeholder="Enter your email address"
                          value={resetEmail}
                          onChange={(e) => setResetEmail(e.target.value)}
                          required
                          className="pl-10 h-10 bg-[#f3f3f5] border-[rgba(0,0,0,0.1)] focus-visible:ring-[#F5C518] focus-visible:ring-[3px]"
                        />
                      </div>
                    </div>

                    {forgotPasswordError && (
                      <div className="p-3 bg-[#FFEBEE] border border-[#E57373] rounded-md">
                        <p className="text-sm text-[#D32F2F]">{forgotPasswordError}</p>
                      </div>
                    )}

                    <Button
                      type="submit"
                      disabled={isForgotPasswordLoading}
                      className="w-full h-10 bg-linear-to-r from-[#C21807] to-[#F5C518] text-white font-medium hover:from-[#E52A16] hover:to-[#FFD84D] transition-all shadow-md active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isForgotPasswordLoading ? (
                        <span className="flex items-center gap-2">
                          <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                          Verifying...
                        </span>
                      ) : (
                        'Verify Email'
                      )}
                    </Button>
                  </motion.form>
                ) : (
                  <motion.form
                    key="reset-password"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.2 }}
                    onSubmit={handlePasswordReset}
                    className="space-y-4"
                  >
                    {/* Email Display (Read-only) */}
                    <div className="space-y-1.5">
                      <Label className="text-[#030213] font-medium text-sm">
                        Email Address
                      </Label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-[#717182]" />
                        <Input
                          type="email"
                          value={resetEmail}
                          disabled
                          className="pl-10 h-10 bg-[#f3f3f5] border-[rgba(0,0,0,0.1)] opacity-60 cursor-not-allowed"
                        />
                      </div>
                    </div>

                    {/* New Password */}
                    <div className="space-y-1.5">
                      <Label htmlFor="newPassword" className="text-[#030213] font-medium text-sm">
                        New Password
                      </Label>
                      <div className="relative">
                        <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-[#717182]" />
                        <Input
                          id="newPassword"
                          type={showNewPassword ? 'text' : 'password'}
                          placeholder="Enter new password (min. 8 characters)"
                          value={newPassword}
                          onChange={(e) => setNewPassword(e.target.value)}
                          required
                          minLength={8}
                          className="pl-10 pr-10 h-10 bg-[#f3f3f5] border-[rgba(0,0,0,0.1)] focus-visible:ring-[#F5C518] focus-visible:ring-[3px]"
                        />
                        <button
                          type="button"
                          onClick={() => setShowNewPassword(!showNewPassword)}
                          className="absolute right-3 top-1/2 transform -translate-y-1/2 text-[#717182] hover:text-[#030213] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C518] rounded p-1"
                          aria-label={showNewPassword ? 'Hide password' : 'Show password'}
                        >
                          {showNewPassword ? (
                            <EyeOff className="w-5 h-5" />
                          ) : (
                            <Eye className="w-5 h-5" />
                          )}
                        </button>
                      </div>
                    </div>

                    {/* Confirm New Password */}
                    <div className="space-y-1.5">
                      <Label htmlFor="confirmNewPassword" className="text-[#030213] font-medium text-sm">
                        Confirm New Password
                      </Label>
                      <div className="relative">
                        <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-[#717182]" />
                        <Input
                          id="confirmNewPassword"
                          type={showConfirmNewPassword ? 'text' : 'password'}
                          placeholder="Confirm your new password"
                          value={confirmNewPassword}
                          onChange={(e) => setConfirmNewPassword(e.target.value)}
                          required
                          className="pl-10 pr-10 h-10 bg-[#f3f3f5] border-[rgba(0,0,0,0.1)] focus-visible:ring-[#F5C518] focus-visible:ring-[3px]"
                        />
                        <button
                          type="button"
                          onClick={() => setShowConfirmNewPassword(!showConfirmNewPassword)}
                          className="absolute right-3 top-1/2 transform -translate-y-1/2 text-[#717182] hover:text-[#030213] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C518] rounded p-1"
                          aria-label={showConfirmNewPassword ? 'Hide password' : 'Show password'}
                        >
                          {showConfirmNewPassword ? (
                            <EyeOff className="w-5 h-5" />
                          ) : (
                            <Eye className="w-5 h-5" />
                          )}
                        </button>
                      </div>
                    </div>

                    {forgotPasswordError && (
                      <div className="p-3 bg-[#FFEBEE] border border-[#E57373] rounded-md">
                        <p className="text-sm text-[#D32F2F]">{forgotPasswordError}</p>
                      </div>
                    )}

                    <Button
                      type="submit"
                      disabled={isForgotPasswordLoading}
                      className="w-full h-10 bg-linear-to-r from-[#C21807] to-[#F5C518] text-white font-medium hover:from-[#E52A16] hover:to-[#FFD84D] transition-all shadow-md active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isForgotPasswordLoading ? (
                        <span className="flex items-center gap-2">
                          <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                          Resetting password...
                        </span>
                      ) : (
                        <span className="flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4" />
                          Reset Password
                        </span>
                      )}
                    </Button>
                  </motion.form>
                )
              ) : isSignup ? (
                <motion.form
                  key="signup"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.2 }}
                  onSubmit={handleSignupSubmit}
                  className="space-y-3"
                >
                  {/* Full Name */}
                  <div className="space-y-1.5">
                    <Label htmlFor="fullName" className="text-[#030213] font-medium text-sm">
                      Full Name
                    </Label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-[#717182]" />
                      <Input
                        id="fullName"
                        type="text"
                        placeholder="Enter your full name"
                        value={signupData.fullName}
                        onChange={(e) => setSignupData({ ...signupData, fullName: e.target.value })}
                        required
                        className="pl-10 h-10 bg-[#f3f3f5] border-[rgba(0,0,0,0.1)] focus-visible:ring-[#F5C518] focus-visible:ring-[3px]"
                      />
                    </div>
                  </div>

                  {/* Phone Number */}
                  <div className="space-y-1.5">
                    <Label htmlFor="phoneNumber" className="text-[#030213] font-medium text-sm">
                      Phone Number
                    </Label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-[#717182]" />
                      <Input
                        id="phoneNumber"
                        type="tel"
                        placeholder="Enter your phone number"
                        value={signupData.phoneNumber}
                        onChange={(e) => setSignupData({ ...signupData, phoneNumber: e.target.value })}
                        required
                        className="pl-10 h-10 bg-[#f3f3f5] border-[rgba(0,0,0,0.1)] focus-visible:ring-[#F5C518] focus-visible:ring-[3px]"
                      />
                    </div>
                  </div>

                  {/* Email */}
                  <div className="space-y-1.5">
                    <Label htmlFor="signupEmail" className="text-[#030213] font-medium text-sm">
                      Email Address
                    </Label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-[#717182]" />
                      <Input
                        id="signupEmail"
                        type="email"
                        placeholder="Enter your email"
                        value={signupData.email}
                        onChange={(e) => setSignupData({ ...signupData, email: e.target.value })}
                        required
                        className="pl-10 h-10 bg-[#f3f3f5] border-[rgba(0,0,0,0.1)] focus-visible:ring-[#F5C518] focus-visible:ring-[3px]"
                      />
                    </div>
                  </div>

                  {/* Password */}
                  <div className="space-y-1.5">
                    <Label htmlFor="signupPassword" className="text-[#030213] font-medium text-sm">
                      Password
                    </Label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-[#717182]" />
                      <Input
                        id="signupPassword"
                        type={showSignupPassword ? 'text' : 'password'}
                        placeholder="Create a password (min. 8 characters)"
                        value={signupData.password}
                        onChange={(e) => setSignupData({ ...signupData, password: e.target.value })}
                        required
                        minLength={8}
                        className="pl-10 pr-10 h-10 bg-[#f3f3f5] border-[rgba(0,0,0,0.1)] focus-visible:ring-[#F5C518] focus-visible:ring-[3px]"
                      />
                      <button
                        type="button"
                        onClick={() => setShowSignupPassword(!showSignupPassword)}
                        className="absolute right-3 top-1/2 transform -translate-y-1/2 text-[#717182] hover:text-[#030213] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C518] rounded p-1"
                        aria-label={showSignupPassword ? 'Hide password' : 'Show password'}
                      >
                        {showSignupPassword ? (
                          <EyeOff className="w-5 h-5" />
                        ) : (
                          <Eye className="w-5 h-5" />
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Confirm Password */}
                  <div className="space-y-1.5">
                    <Label htmlFor="confirmPassword" className="text-[#030213] font-medium text-sm">
                      Confirm Password
                    </Label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-[#717182]" />
                      <Input
                        id="confirmPassword"
                        type={showConfirmPassword ? 'text' : 'password'}
                        placeholder="Confirm your password"
                        value={signupData.confirmPassword}
                        onChange={(e) => setSignupData({ ...signupData, confirmPassword: e.target.value })}
                        required
                        className="pl-10 pr-10 h-10 bg-[#f3f3f5] border-[rgba(0,0,0,0.1)] focus-visible:ring-[#F5C518] focus-visible:ring-[3px]"
                      />
                      <button
                        type="button"
                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                        className="absolute right-3 top-1/2 transform -translate-y-1/2 text-[#717182] hover:text-[#030213] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C518] rounded p-1"
                        aria-label={showConfirmPassword ? 'Hide password' : 'Show password'}
                      >
                        {showConfirmPassword ? (
                          <EyeOff className="w-5 h-5" />
                        ) : (
                          <Eye className="w-5 h-5" />
                        )}
                      </button>
                    </div>
                  </div>

                  {signupError && (
                    <div className="p-3 bg-[#FFEBEE] border border-[#E57373] rounded-md">
                      <p className="text-sm text-[#D32F2F]">{signupError}</p>
                    </div>
                  )}

                  <Button
                    type="submit"
                    disabled={isSignupLoading}
                    className="w-full h-10 bg-linear-to-r from-[#C21807] to-[#F5C518] text-white font-medium hover:from-[#E52A16] hover:to-[#FFD84D] transition-all shadow-md active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSignupLoading ? (
                      <span className="flex items-center gap-2">
                        <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        Creating account...
                      </span>
                    ) : (
                      <span className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4" />
                        Create Account
                      </span>
                    )}
                  </Button>
                </motion.form>
              ) : (
                <motion.form
                  key="login"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ duration: 0.2 }}
                  onSubmit={handleLoginSubmit}
                  className="space-y-4"
                >
              {/* Email/Username Field */}
              <div className="space-y-1.5">
                <Label htmlFor="email" className="text-[#030213] font-medium text-sm">
                  Email
                </Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-[#717182]" />
                  <Input
                    id="email"
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="pl-10 h-11 bg-[#f3f3f5] border-[rgba(0,0,0,0.1)] focus-visible:ring-[#F5C518] focus-visible:ring-[3px]"
                  />
                </div>
              </div>

              {/* Password Field */}
              <div className="space-y-1.5">
                <Label htmlFor="password" className="text-[#030213] font-medium text-sm">
                  Password
                </Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-[#717182]" />
                  <Input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    className="pl-10 pr-10 h-11 bg-[#f3f3f5] border-[rgba(0,0,0,0.1)] focus-visible:ring-[#F5C518] focus-visible:ring-[3px] [&::-webkit-credentials-auto-fill-button]:hidden [&::-ms-reveal]:hidden [&::-ms-clear]:hidden"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-[#717182] hover:text-[#030213] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C518] rounded p-1"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? (
                      <EyeOff className="w-5 h-5" />
                    ) : (
                      <Eye className="w-5 h-5" />
                    )}
                  </button>
                </div>
                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={() => {
                      setIsForgotPassword(true);
                      setError(null);
                    }}
                    className="text-sm text-[#C21807] hover:text-[#E52A16] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C518] rounded px-2 py-1"
                  >
                    Forgot password?
                  </button>
                </div>
              </div>

              {/* Remember Me & Login Button */}
              <div className="space-y-3">
                <div className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    id="remember"
                    className="w-4 h-4 rounded border-[rgba(0,0,0,0.1)] text-[#C21807] focus:ring-[#F5C518] focus:ring-2"
                  />
                  <Label
                    htmlFor="remember"
                    className="text-sm text-[#717182] font-normal cursor-pointer"
                  >
                    Remember me
                  </Label>
                </div>

                <Button
                  type="submit"
                  disabled={isLoading}
                  className="w-full h-10 bg-linear-to-r from-[#C21807] to-[#F5C518] text-white font-medium hover:from-[#E52A16] hover:to-[#FFD84D] transition-all shadow-md active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isLoading ? (
                    <span className="flex items-center gap-2">
                      <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Signing in...
                    </span>
                  ) : (
                    'Sign In'
                  )}
                </Button>

                {error && (
                  <p className="text-sm text-[#D32F2F]">
                    {error}
                  </p>
                )}
              </div>
                </motion.form>
              )}
            </AnimatePresence>

            {/* Divider - Only show on login */}
            {!isSignup && !isForgotPassword && (
              <div className="relative my-4">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-[rgba(0,0,0,0.1)]" />
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                  <span className="bg-white px-2 text-[#717182]">Or continue with</span>
                </div>
              </div>
            )}

            {/* Additional Options */}
            <div className="text-center text-sm text-[#717182]">
              {isForgotPassword ? (
                <button
                  type="button"
                  onClick={() => {
                    setIsForgotPassword(false);
                    setForgotPasswordStep('email');
                    setForgotPasswordError(null);
                    setResetEmail('');
                    setNewPassword('');
                    setConfirmNewPassword('');
                  }}
                  className="flex items-center justify-center gap-2 text-[#C21807] hover:text-[#E52A16] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C518] rounded px-2 py-1 mx-auto"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Back to Login
                </button>
              ) : isSignup ? (
                <>
                  Already have an account?{' '}
                  <button
                    type="button"
                    onClick={() => {
                      setIsSignup(false);
                      setSignupError(null);
                    }}
                    className="text-[#C21807] hover:text-[#E52A16] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C518] rounded px-2 py-1"
                  >
                    Sign in
                  </button>
                </>
              ) : (
                <>
                  Don't have an account?{' '}
                  <button
                    type="button"
                    onClick={() => {
                      setIsSignup(true);
                      setError(null);
                    }}
                    className="text-[#C21807] hover:text-[#E52A16] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C518] rounded px-2 py-1"
                  >
                    Sign up
                  </button>
                </>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Footer */}
        <div className="mt-4 text-center text-xs text-[#717182]">
          <p>© 2024 India Post Intelligent Platform. All rights reserved.</p>
        </div>
      </motion.div>
      </div>
    </>
  );
}

