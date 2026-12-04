// assets/dummyStyles.js
// Modern Violet & Slate Finance Theme (All original object names preserved)

export const dashboardStyles = {
  // Layout styles
  container: "min-h-screen bg-slate-50 p-4 md:p-6",
  
  // Header styles
  headerContainer: "bg-white rounded-2xl p-6 mb-8 shadow-sm border border-slate-100 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4",
  headerContent: "flex flex-col gap-1",
  headerTitle: "text-2xl md:text-3xl font-bold text-slate-900",
  headerSubtitle: "text-slate-500 text-sm mt-1",
  
  // Button styles
  addButton: "flex items-center gap-2 bg-violet-600 hover:bg-violet-700 text-white px-4 py-2.5 rounded-xl transition-all shadow-sm font-medium text-sm",
  
  // Time frame selector styles
  timeFrameContainer: "flex justify-end mt-4",
  timeFrameWrapper: "flex gap-1 bg-slate-100 p-1 rounded-xl border border-slate-200",
  timeFrameButton: (isActive) => 
    `px-3 py-1.5 text-sm rounded-lg font-medium transition-all ${
      isActive 
        ? "bg-white text-violet-600 shadow-sm" 
        : "text-slate-600 hover:text-slate-900"
    }`,
  
  // Summary cards grid
  summaryGrid: "grid grid-cols-1 md:grid-cols-3 gap-5 mb-8",
  
  // Financial card styles
  balanceBadge: "bg-violet-50 text-violet-700 px-2.5 py-1 rounded-lg text-xs font-medium",
  expenseBadge: "bg-rose-50 text-rose-700 px-2.5 py-1 rounded-lg text-xs font-medium",
  
  // Gauge container styles
  gaugeGrid: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8",
  
  // Pie chart container styles
  pieChartContainer: "bg-white rounded-2xl p-6 shadow-sm border border-slate-100 mb-8",
  pieChartHeader: "flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-3",
  pieChartTitle: "text-lg font-bold text-slate-900 flex items-center gap-2",
  pieChartSubtitle: "text-sm text-slate-500",
  pieChartHeight: "h-80",
  
  // Pie chart tooltip styles
  tooltipContent: {
    backgroundColor: "#ffffff",
    border: "1px solid #e2e8f0",
    borderRadius: "0.75rem",
    boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)",
    padding: "12px",
  },
  tooltipItem: { fontWeight: 500, color: "#1e293b" },
  
  // Legend styles
  legendWrapper: { paddingTop: 12 },
  legendText: "text-sm font-medium text-slate-600",
  
  // Income/Expense lists grid
  listsGrid: "grid grid-cols-1 lg:grid-cols-2 gap-6",
  
  // List container styles
  listContainer: "bg-white rounded-2xl p-6 shadow-sm border border-slate-100",
  listHeader: "flex justify-between items-center mb-5",
  listTitle: "text-lg font-bold text-slate-900 flex items-center gap-2",
  listSubtitle: "text-sm text-slate-500 font-normal",
  
  // Record count badges
  incomeCountBadge: "text-xs bg-emerald-50 px-2.5 py-1 text-emerald-700 font-medium rounded-full",
  expenseCountBadge: "text-xs bg-rose-50 px-2.5 py-1 text-rose-700 font-medium rounded-full",
  
  // Transaction item styles
  transactionList: "space-y-3",
  incomeTransactionItem: "flex items-center justify-between p-3.5 bg-slate-50 hover:bg-slate-100/80 rounded-xl transition-colors",
  expenseTransactionItem: "flex items-center justify-between p-3.5 bg-slate-50 hover:bg-slate-100/80 rounded-xl transition-colors",
  
  // Transaction icon container
  incomeIconContainer: "p-2.5 bg-emerald-100 text-emerald-700 rounded-xl",
  expenseIconContainer: "p-2.5 bg-rose-100 text-rose-700 rounded-xl",
  
  // Transaction content
  transactionContent: "flex items-center gap-3",
  transactionDescription: "font-medium text-slate-900 text-sm",
  transactionCategory: "text-xs text-slate-500",
  transactionAmount: "text-right",
  incomeAmount: "font-semibold text-emerald-600 text-sm",
  expenseAmount: "font-semibold text-rose-600 text-sm",
  transactionDate: "text-xs text-slate-400 mt-0.5",
  
  // Empty state styles
  emptyState: "text-center py-10",
  emptyIconContainer: (color) => `w-14 h-14 mx-auto mb-3 rounded-full ${color} flex items-center justify-center`,
  emptyText: "text-slate-600 text-sm font-medium",
  
  // View all button styles
  viewAllContainer: "pt-4 border-t border-slate-100 mt-4",
  viewAllButton: "w-full flex items-center justify-center gap-2 py-2.5 text-violet-600 hover:text-violet-700 text-sm font-medium hover:bg-violet-50 rounded-xl transition-colors",
  
  // Icon container styles
  iconContainer: (color) => `p-2.5 ${color} rounded-xl`,
  walletIconContainer: "p-2.5 bg-violet-100 text-violet-600 rounded-xl",
  arrowDownIconContainer: "p-2.5 bg-rose-100 text-rose-600 rounded-xl",
  piggyBankIconContainer: "p-2.5 bg-emerald-100 text-emerald-600 rounded-xl",
};

// Additional styles for financial trends
export const trendStyles = {
  positive: "text-emerald-600 font-medium",
  negative: "text-rose-600 font-medium",
  positiveRate: "bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded text-xs font-medium",
  negativeRate: "bg-rose-50 text-rose-700 px-2 py-0.5 rounded text-xs font-medium",
};

// Chart specific styles
export const chartStyles = {
  pieChart: "text-xs",
};

// Income page styles
export const incomeStyles = {
  wrapper: "space-y-6 max-w-7xl mx-auto p-4 md:p-6",
  headerContainer: "bg-white rounded-2xl p-6 shadow-sm border border-slate-100 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4",
  header: "flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6",
  headerTitle: "text-2xl font-bold text-slate-900",
  headerSubtitle: "text-slate-500 text-sm mt-1",
  addButton: "flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2.5 rounded-xl transition-all shadow-sm font-medium text-sm",
  summaryGrid: "grid grid-cols-1 md:grid-cols-3 gap-5",
  chartContainer: "bg-white rounded-2xl p-6 shadow-sm border border-slate-100",
  chartTitle: "text-lg font-bold text-slate-900 mb-4 flex items-center gap-2",
  listContainer: "bg-white rounded-2xl p-6 shadow-sm border border-slate-100",
  sectionTitle: "text-lg font-bold text-slate-900 mb-4 flex items-center gap-2",
  filterContainer: "flex flex-col sm:flex-row gap-3 w-full sm:w-auto",
  filterSelect: "bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-emerald-500 w-full",
  exportButton: "flex items-center justify-center gap-2 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 px-3 py-2 rounded-xl text-sm font-medium transition-all w-full sm:w-auto",
  transactionList: "space-y-3",
  viewAllButton: "mt-4 w-full text-center py-2.5 text-emerald-600 hover:bg-emerald-50 rounded-xl transition-colors font-medium text-sm flex items-center justify-center gap-2",
  emptyStateContainer: "text-center py-8",
  emptyStateIcon: "w-12 h-12 mx-auto mb-3 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-600",
  emptyStateText: "text-slate-800 font-medium text-sm",
  emptyStateSubtext: "text-xs text-slate-500 mt-1",
  emptyStateButton: "mt-4 flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2.5 rounded-xl transition-all text-sm mx-auto font-medium",
  timeFrameContainer: "flex justify-center md:justify-end mt-4",
  chartHeaderContainer: "flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-5",
  chartHeight: "h-72",
  tooltipContent: {
    backgroundColor: "#ffffff",
    border: "1px solid #e2e8f0",
    borderRadius: "0.75rem",
    boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)",
    padding: "12px",
  },
  iconGreen: "p-2.5 bg-emerald-100 text-emerald-600 rounded-xl",
  iconBlue: "p-2.5 bg-blue-100 text-blue-600 rounded-xl",
  iconPurple: "p-2.5 bg-purple-100 text-purple-600 rounded-xl",
  textGreen: "text-emerald-600",
  textBlue: "text-blue-600",
  textPurple: "text-purple-600",
  filterIcon: "absolute right-2 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none",
  borderGreen: "border-l-4 border-emerald-500",
  borderBlue: "border-l-4 border-blue-500",
  borderPurple: "border-l-4 border-purple-500",
};

// Expense page styles
export const expensePageStyles = {
  container: "space-y-6 max-w-7xl mx-auto",
  headerCard: "bg-white rounded-2xl p-6 shadow-sm border border-slate-100 mb-6",
  headerContainer: "flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-4",
  headerTitle: "text-2xl font-bold text-slate-900",
  headerSubtitle: "text-slate-500 text-sm mt-1",
  addButton: "flex items-center gap-2 bg-rose-600 hover:bg-rose-700 text-white px-4 py-2.5 rounded-xl transition-all shadow-sm font-medium text-sm",
  cardsGrid: "grid grid-cols-1 md:grid-cols-3 gap-5",
  chartContainer: "bg-white rounded-2xl p-6 shadow-sm border border-slate-100",
  chartHeader: "flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-5",
  chartTitle: "text-lg font-bold text-slate-900 mb-4 flex items-center gap-2",
  exportButton: "flex items-center gap-1 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 px-3 py-2 rounded-xl text-sm font-medium transition-all",
  chart: "h-72",
  transactionsContainer: "bg-white rounded-2xl p-6 shadow-sm border border-slate-100",
  transactionsHeader: "flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-4",
  transactionsTitle: "text-lg font-bold text-slate-900",
  filterSelect: "bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-rose-500 w-full",
  transactionsList: "space-y-3",
  viewAllButton: "mt-4 w-full text-center py-2.5 text-rose-600 hover:bg-rose-50 rounded-xl transition-colors font-medium text-sm flex items-center justify-center gap-2",
  emptyState: "text-center py-8",
  emptyStateIcon: "w-12 h-12 mx-auto mb-3 rounded-full bg-rose-50 flex items-center justify-center text-rose-600",
  emptyStateText: "text-slate-800 font-medium text-sm",
  emptyStateSubtext: "text-xs text-slate-500 mt-1",
  iconOrange: "p-2.5 bg-orange-100 text-orange-600 rounded-xl",
  iconAmber: "p-2.5 bg-amber-100 text-amber-600 rounded-xl",
  iconYellow: "p-2.5 bg-yellow-100 text-yellow-600 rounded-xl",
  textOrange: "text-orange-600",
  textAmber: "text-amber-600",
  textYellow: "text-yellow-600",
  borderOrange: "border-l-4 border-orange-500",
  borderAmber: "border-l-4 border-amber-500",
  borderYellow: "border-l-4 border-yellow-500",
  tooltipContent: {
    backgroundColor: "#ffffff",
    border: "1px solid #e2e8f0",
    borderRadius: "0.75rem",
    boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)",
    padding: "12px",
  },
  chartHeight: "h-72",
  chartExportButton: "flex items-center gap-1 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 px-3 py-2 rounded-xl text-sm font-medium transition-all",
  timeframePositioning: "flex justify-center md:justify-end mt-4",
  transactionItemContainer: "flex items-center justify-between p-3.5 bg-slate-50 hover:bg-slate-100/80 rounded-xl transition-all border border-slate-100",
  transactionAmount: "font-semibold text-rose-600 text-sm",
  transactionIcon: "p-2.5 rounded-xl",
};

// Profile styles
export const profileStyles = {
  container: "max-w-3xl mx-auto py-8 px-4",
  mainContainer: "bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden",
  header: "bg-gradient-to-r from-violet-600 to-indigo-700 p-8 text-center",
  avatar: "w-20 h-20 mx-auto rounded-full bg-white/20 flex items-center justify-center text-white text-2xl font-bold mb-3",
  userName: "text-xl font-bold text-white",
  userEmail: "text-violet-100 text-sm mt-1",
  content: "p-8 space-y-6",
  grid: "grid grid-cols-1 md:grid-cols-2 gap-6",
  card: "bg-slate-50 rounded-xl p-5 border border-slate-100",
  cardTitle: "text-base font-semibold text-slate-800 mb-4 flex items-center gap-2",
  icon: "w-4 h-4 text-violet-600",
  label: "text-xs font-medium text-slate-500 block mb-1",
  input: "w-full px-3.5 py-2 bg-white border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-violet-500 focus:border-violet-500",
  inputWithError: "w-full px-3.5 py-2 bg-slate-50 border border-rose-300 rounded-xl text-sm",
  buttonPrimary: "flex-1 bg-violet-600 hover:bg-violet-700 text-white py-2.5 rounded-xl text-sm font-medium shadow-sm transition-all",
  buttonSecondary: "flex-1 py-2.5 border border-slate-200 text-slate-700 rounded-xl text-sm font-medium hover:bg-slate-50 transition-all",
  editButton: "text-violet-600 hover:text-violet-700 font-medium text-sm",
  changeButton: "text-violet-600 hover:text-violet-700 font-medium text-sm",
  securityItem: "flex items-center justify-between p-4 bg-white rounded-xl border border-slate-100",
  securityText: "font-medium text-sm text-slate-500",
  modalContent: "bg-white rounded-2xl p-6 w-full max-w-md shadow-xl border border-slate-100",
  modalHeader: "flex justify-between items-center mb-5",
  modalTitle: "text-lg font-bold text-slate-900",
  passwordLabel: "block text-xs font-medium text-slate-700 mb-1",
  passwordContainer: "relative",
  passwordToggle: "absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-600",
  errorText: "mt-1 text-xs text-rose-600"
};

// Modal styles
export const modalStyles = {
  overlay: "fixed inset-0 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center p-4 z-50",
  modalContainer: "bg-white rounded-2xl p-6 max-w-md w-full shadow-xl border border-slate-100",
  modalHeader: "flex justify-between items-center mb-5",
  modalTitle: "text-lg font-bold text-slate-900",
  closeButton: "text-slate-400 hover:text-slate-600",
  form: "space-y-4",
  label: "block text-xs font-medium text-slate-700 mb-1.5",
  input: (ringColor) => `w-full border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 ${ringColor}`,
  typeButtonContainer: "flex gap-3",
  typeButton: (isSelected, color) => 
    `flex-1 py-2.5 rounded-xl text-sm font-medium transition-all ${
      isSelected 
        ? `${color} text-white shadow-sm` 
        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
    }`,
  submitButton: (color) => `w-full text-white py-3 rounded-xl text-sm font-medium shadow-sm transition-all mt-4 ${color}`,
  colorClasses: {
    teal: {
      button: "bg-violet-600 hover:bg-violet-700",
      ring: "focus:ring-violet-500",
      typeButtonSelected: "bg-violet-600",
    },
    orange: {
      button: "bg-rose-600 hover:bg-rose-700",
      ring: "focus:ring-rose-500",
      typeButtonSelected: "bg-rose-600",
    },
  },
};

// Login styles
export const loginStyles = {
  pageContainer: "min-h-screen flex items-center justify-center p-4 bg-slate-50",
  cardContainer: "w-full max-w-md bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden",
  header: "bg-gradient-to-r from-violet-600 to-indigo-700 p-8 text-center",
  avatar: "w-20 h-20 mx-auto rounded-full bg-white/20 flex items-center justify-center text-white text-2xl font-bold mb-3",
  headerTitle: "text-xl font-bold text-white",
  headerSubtitle: "text-violet-100 text-sm mt-1",
  formContainer: "p-8 space-y-4",
  errorContainer: "mb-4 p-3 bg-rose-50 text-rose-700 rounded-xl text-sm flex items-center",
  errorIcon: "w-5 h-5 rounded-full bg-rose-100 flex items-center justify-center mr-2.5",
  errorText: "break-words text-xs",
  label: "block text-xs font-medium text-slate-700 mb-1",
  inputContainer: "relative",
  inputIcon: "absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400",
  input: "w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-violet-500 focus:border-violet-500",
  passwordInput: "w-full pl-10 pr-10 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-violet-500 focus:border-violet-500",
  passwordToggle: "absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 hover:text-slate-600",
  checkboxContainer: "flex items-center mb-5",
  checkbox: "w-4 h-4 text-violet-600 border-slate-300 rounded focus:ring-violet-500",
  checkboxLabel: "ml-2 block text-xs text-slate-700",
  button: "w-full bg-violet-600 hover:bg-violet-700 text-white py-3 rounded-xl text-sm font-medium shadow-sm transition-all flex items-center justify-center",
  buttonDisabled: "opacity-80 cursor-not-allowed",
  signUpContainer: "mt-6 text-center text-sm",
  signUpText: "text-slate-600",
  signUpLink: "font-medium text-violet-600 hover:underline",
  spinner: "animate-spin -ml-1 mr-2 h-4 w-4 text-white"
};

// Navbar styles
export const navbarStyles = {
  header: "sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-100 shadow-sm",
  container: "flex items-center justify-between px-4 py-3 md:px-8 max-w-7xl mx-auto",
  logoContainer: "flex items-center gap-2 cursor-pointer",
  logoImage: "w-10 h-10 rounded-xl overflow-hidden",
  logoText: "text-xl font-bold text-slate-900 tracking-tight",
  userContainer: "relative",
  userButton: "flex items-center gap-2 px-3 py-1.5 rounded-xl hover:bg-slate-50 transition-colors",
  userAvatar: "w-8 h-8 flex items-center justify-center rounded-full bg-violet-600 text-white font-bold text-sm",
  statusIndicator: "absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 bg-emerald-500 rounded-full border-2 border-white",
  userTextContainer: "text-left hidden md:block",
  userName: "text-sm font-medium text-slate-800 truncate max-w-[120px]",
  userEmail: "text-xs text-slate-500 truncate max-w-[120px]",
  chevronIcon: (isOpen) => `w-4 h-4 text-slate-400 transition-transform ${isOpen ? "rotate-180" : ""}`,
  dropdownMenu: "absolute top-12 right-0 w-56 bg-white rounded-2xl shadow-xl border border-slate-100 z-50 p-1.5",
  dropdownHeader: "px-3 py-2.5 border-b border-slate-100 flex items-center gap-3",
  dropdownAvatar: "w-9 h-9 rounded-full bg-violet-600 flex items-center justify-center text-white font-bold text-sm",
  dropdownName: "text-sm font-medium text-slate-800",
  dropdownEmail: "text-xs text-slate-500",
  menuItemContainer: "space-y-0.5 pt-1",
  menuItem: "w-full px-3 py-2 text-left hover:bg-slate-50 text-xs text-slate-700 flex items-center gap-2.5 rounded-xl font-medium",
  menuItemBorder: "pt-1 border-t border-slate-100 mt-1",
  logoutButton: "flex w-full items-center gap-2.5 px-3 py-2 text-xs hover:bg-rose-50 text-rose-600 rounded-xl font-medium transition-colors"
};

// Signup styles
export const signupStyles = {
  pageContainer: "min-h-screen flex items-center justify-center p-4 bg-slate-50",
  cardContainer: "w-full max-w-md bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden",
  header: "bg-gradient-to-r from-violet-600 to-indigo-700 p-8 text-center relative",
  avatar: "w-20 h-20 mx-auto rounded-full bg-white/20 flex items-center justify-center text-white text-2xl font-bold mb-3",
  headerTitle: "text-xl font-bold text-white",
  headerSubtitle: "text-violet-100 text-sm mt-1",
  backButton: "absolute top-4 left-4 p-2 text-white rounded-full hover:bg-white/10 transition-colors",
  formContainer: "p-8 space-y-4",
  apiError: "mb-4 text-center text-xs text-rose-600",
  fieldError: "mt-1 text-xs text-rose-600",
  label: "block text-xs font-medium text-slate-700 mb-1",
  inputContainer: "relative",
  inputIcon: "absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400",
  input: "w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-violet-500 focus:border-violet-500",
  passwordInput: "w-full pl-10 pr-10 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-violet-500 focus:border-violet-500",
  passwordToggle: "absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 hover:text-slate-600",
  checkboxContainer: "flex items-center",
  checkbox: "w-4 h-4 text-violet-600 border-slate-300 rounded focus:ring-violet-500",
  checkboxLabel: "ml-2 block text-xs text-slate-700",
  button: "w-full bg-violet-600 hover:bg-violet-700 text-white py-3 rounded-xl text-sm font-medium shadow-sm transition-all flex items-center justify-center",
  buttonDisabled: "opacity-80 cursor-not-allowed",
  signInContainer: "mt-6 text-center text-sm",
  signInText: "text-slate-600",
  signInLink: "font-medium text-violet-600 hover:underline",
  spinner: "animate-spin -ml-1 mr-2 h-4 w-4 text-white"
};

// Transaction item styles
export const transactionItemStyles = {
  container: (isEditing, classes) => 
    `flex flex-col md:flex-row items-stretch justify-between gap-3 p-3.5 rounded-xl border border-slate-100 mb-3 last:mb-0 ${isEditing ? classes.bg : "hover:bg-slate-50 transition-colors"}`,
  mainContainer: "flex items-center gap-3 flex-1 min-w-0",
  actionsContainer: "flex items-center justify-between gap-3 mt-2 md:mt-0",
  amountContainer: "min-w-[100px] flex-shrink-0 flex justify-end",
  buttonsContainer: "flex gap-1 flex-shrink-0",
  iconContainer: (iconClass, classes) => `${iconClass} ${classes.iconBg}`,
  contentContainer: "min-w-0 flex-1",
  description: "font-medium text-slate-900 text-sm truncate",
  details: "text-xs text-slate-500 mt-0.5 truncate",
  input: (hasError, classes) => 
    `w-full bg-white border rounded-xl px-3 py-1.5 text-sm focus:outline-none focus:ring-2 ${hasError ? "border-rose-500 ring-rose-500" : `${classes.border} ${classes.ring}`}`,
  amountInput: (hasError, classes) => 
    `w-full max-w-[120px] bg-white border rounded-xl px-3 py-1.5 text-sm focus:outline-none focus:ring-2 ${hasError ? "border-rose-500 ring-rose-500" : `${classes.border} ${classes.ring}`}`,
  errorText: "text-xs text-rose-600 mt-1",
  amountText: (amountClass, classes) => `${amountClass} ${classes.text} text-sm font-semibold`,
  saveButton: (classes) => `p-2 ${classes.button} text-white rounded-xl shadow-sm`,
  cancelButton: "p-2 bg-slate-200 text-slate-700 rounded-xl hover:bg-slate-300",
  editButton: (classes) => `p-2 ${classes.text} rounded-xl hover:${classes.bg}`,
  deleteButton: (classes) => `p-2 ${classes.text} rounded-xl hover:${classes.bg}`
};

// Sidebar styles
export const sidebarStyles = {
  sidebarContainer: {
    base: "hidden lg:flex flex-col pt-3 fixed top-16 bottom-0 z-30"
  },
  sidebarInner: {
    base: "bg-white border-r border-slate-100 shadow-sm h-full flex flex-col w-64"
  },
  userProfileContainer: {
    base: "p-4 border-b border-slate-100",
    collapsed: "px-3",
    expanded: "px-5"
  },
  userInitials: {
    base: "w-10 h-10 rounded-xl bg-violet-600 flex items-center justify-center text-white font-bold text-base"
  },
  menuList: {
    base: "space-y-1 px-3 py-4"
  },
  menuItem: {
    base: "relative flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors",
    active: "text-violet-600 bg-violet-50",
    inactive: "text-slate-600 hover:text-slate-900 hover:bg-slate-50",
    collapsed: "justify-center px-0",
    expanded: "px-3.5"
  },
  menuIcon: {
    active: "text-violet-600",
    inactive: "text-slate-400"
  },
  activeIndicator: "absolute right-3 w-2 h-2 bg-violet-500 rounded-full",
  toggleButton: {
    base: "absolute -right-3 top-10 z-20 w-6 h-6 bg-white border border-slate-200 rounded-full flex items-center justify-center text-slate-400 hover:text-violet-600 hover:border-violet-300 shadow-sm transition-all"
  },
  footerContainer: {
    base: "border-t border-slate-100 p-4 mt-auto",
    collapsed: "px-3",
    expanded: "px-5"
  },
  footerLink: {
    base: "flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-medium text-slate-600 hover:text-violet-700 hover:bg-slate-50",
    collapsed: "justify-center"
  },
  logoutButton: {
    base: "flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-medium text-slate-600 hover:text-rose-600 hover:bg-rose-50 w-full mt-1",
    collapsed: "justify-center"
  },
  mobileOverlay: "fixed inset-0 z-40 lg:hidden",
  mobileBackdrop: "absolute inset-0 bg-slate-900/40 backdrop-blur-sm",
  mobileSidebar: {
    base: "absolute left-0 top-0 bottom-0 w-4/5 max-w-sm bg-white shadow-2xl rounded-r-2xl overflow-hidden flex flex-col"
  },
  mobileHeader: "p-5 flex justify-between items-center border-b border-slate-100",
  mobileUserContainer: "flex items-center gap-3",
  mobileCloseButton: "p-2 rounded-xl hover:bg-slate-100",
  mobileMenuList: "space-y-1 p-4",
  mobileMenuItem: {
    base: "flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium",
    active: "text-violet-600 bg-violet-50",
    inactive: "text-slate-600 hover:bg-slate-50"
  },
  mobileFooter: "border-t border-slate-100 p-5 mt-auto",
  mobileFooterLink: "flex items-center gap-3 py-2 text-sm font-medium text-slate-600 hover:text-violet-700",
  mobileLogoutButton: "flex items-center gap-3 py-2 text-sm font-medium text-rose-600 w-full",
  mobileMenuButton: "lg:hidden fixed bottom-6 right-6 z-50 w-12 h-12 bg-violet-600 text-white rounded-full flex items-center justify-center shadow-lg"
};

// Main styles object
export const styles = {
  layout: {
    root: "min-h-screen bg-slate-50",
    mainContainer: (sidebarCollapsed) => 
      `p-4 md:p-6 pt-6 transition-all duration-300 ${sidebarCollapsed ? 'lg:ml-20' : 'lg:ml-64'}`,
  },
  header: {
    container: "flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4",
    title: "text-xl md:text-2xl font-bold text-slate-900",
    subtitle: "text-slate-500 text-sm",
  },
  statCards: {
    grid: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 mb-6",
    card: "bg-white p-5 rounded-2xl shadow-sm border border-slate-100",
    cardHeader: "flex justify-between items-start",
    cardTitle: "text-xs font-medium text-slate-500",
    cardValue: "text-xl font-bold text-slate-900 mt-1",
    iconContainer: (color) => `bg-${color}-50 p-2.5 rounded-xl`,
    icon: (color) => `w-5 h-5 text-${color}-600`,
    cardFooter: "text-xs text-slate-400 mt-2",
  },
  grid: {
    main: "grid grid-cols-1 lg:grid-cols-3 gap-6",
    leftColumn: "lg:col-span-2 space-y-6",
    rightColumn: "lg:col-span-4 space-y-6",
  },
  cards: {
    base: "bg-white rounded-2xl p-6 shadow-sm border border-slate-100",
    header: "flex justify-between items-center mb-5",
    title: "text-lg font-bold text-slate-900 flex items-center gap-2.5",
    titleIcon: "w-5 h-5 text-violet-600",
  },
  transactions: {
    cardHeader: "flex justify-between items-center mb-4",
    cardTitle: "text-lg font-bold text-slate-900 flex items-center gap-2",
    refreshButton: "p-2 rounded-xl hover:bg-slate-100 transition-colors",
    refreshIcon: (loading) => `w-4 h-4 text-slate-400 ${loading ? 'animate-spin' : ''}`,
    dataStackingInfo: "flex items-center gap-2 text-xs text-violet-700 mb-4 bg-violet-50 p-2.5 rounded-xl border border-violet-100",
    dataStackingIcon: "w-4 h-4 text-violet-500",
    listContainer: "space-y-3 max-h-[450px] overflow-y-auto pr-1",
    transactionItem: "flex items-center justify-between p-3.5 hover:bg-slate-50 rounded-xl transition-all border border-slate-100",
    iconWrapper: (type) => type === 'income' ? 'bg-emerald-100 text-emerald-600 p-2.5 rounded-xl' : 'bg-rose-100 text-rose-600 p-2.5 rounded-xl',
    icon: "w-4 h-4",
    details: "min-w-0 ml-3",
    description: "font-medium text-slate-900 text-sm truncate max-w-[140px]",
    meta: "text-xs text-slate-400 mt-0.5",
    amount: (type) => `font-semibold text-sm ${type === 'income' ? 'text-emerald-600' : 'text-rose-600'}`,
    emptyState: "text-center py-8",
    emptyIconContainer: "w-12 h-12 mx-auto mb-3 rounded-full bg-violet-50 flex items-center justify-center",
    emptyIcon: "w-6 h-6 text-violet-500",
    emptyText: "text-slate-600 text-sm font-medium",
    viewAllContainer: "pt-4 border-t border-slate-100 mt-4",
    viewAllButton: "w-full flex items-center justify-center gap-2 py-2.5 text-violet-600 font-medium hover:bg-violet-50 rounded-xl transition-colors text-sm",
  },
  categories: {
    title: "text-lg font-bold text-slate-900 mb-5 flex items-center gap-2",
    titleIcon: "w-5 h-5 text-violet-600",
    list: "space-y-3.5",
    categoryItem: "flex items-center justify-between text-sm",
    categoryIconContainer: "bg-slate-100 p-2.5 rounded-xl",
    categoryIcon: "w-4 h-4 text-slate-600",
    categoryName: "font-medium text-slate-700",
    categoryAmount: "font-semibold text-slate-900",
    summaryContainer: "mt-6 pt-5 border-t border-slate-100",
    summaryGrid: "grid grid-cols-2 gap-3",
    summaryIncomeCard: "bg-emerald-50/60 border border-emerald-100 rounded-xl p-3.5",
    summaryExpenseCard: "bg-rose-50/60 border border-rose-100 rounded-xl p-3.5",
    summaryTitle: "text-xs text-slate-500",
    summaryValue: "text-xs font-bold text-slate-900 mt-0.5",
  },
  colors: {
    transaction: {
      text: (type) => type === 'income' ? 'text-emerald-600' : 'text-rose-600',
      bg: (type) => type === 'income' ? 'bg-emerald-100 text-emerald-600' : 'bg-rose-100 text-rose-600',
    },
    expenseChange: (change) => change > 0 ? 'text-rose-600' : 'text-emerald-600',
  },
};

// Helper function to combine class names
export const cn = (...classes) => classes.filter(Boolean).join(" ");