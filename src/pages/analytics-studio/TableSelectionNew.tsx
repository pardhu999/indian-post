import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  ChevronRight,
  ChevronDown,
  Table2,
  Database,
  Check,
  Eye,
  Hash,
  Calendar,
  Type,
  ToggleLeft,
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  Search,
  Filter,
  X,
  Pencil,
  Save,
  XCircle
} from 'lucide-react';
import { Button } from '../../components/ui/button';
import { Card } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import { quickInsightsApi } from '../../api/analytics/quickInsightsApi';

interface TableSelectionProps {
  onComplete: (selectedTables?: string[], metadataTableName?: string, dbId?: string) => void;
  transformedTables?: string[];
  onBack?: () => void;
  mode?: 'quick' | 'modeling';
  selectedDbId?: string;
}

type PreviewColumn = { name: string; type: string; sample: string; description: string; category: string };

const MOCK_DATABASES = [
  {
    name: 'PostgreSQL',
    schemas: [
      { name: 'public', tables: [{ name: 'revenue_transactions', rows: '456K', columns: 12 }, { name: 'customer_profiles', rows: '125K', columns: 8 }, { name: 'product_catalog', rows: '2.4K', columns: 15 }, { name: 'orders', rows: '892K', columns: 18 }] },
      { name: 'analytics', tables: [{ name: 'daily_metrics', rows: '1.2K', columns: 25 }, { name: 'user_sessions', rows: '3.4M', columns: 10 }] },
    ],
  },
];

const DEFAULT_PREVIEW_COLUMNS: PreviewColumn[] = [];
const DEFAULT_PREVIEW_ROWS: string[][] = [];

export function TableSelection({ 
  onComplete, 
  transformedTables = ['revenue_transactions'], 
  onBack,
  mode = 'quick',
  selectedDbId = '',
}: TableSelectionProps) {
  const [expandedSchemas, setExpandedSchemas] = useState<string[]>(['public', 'analytics']);
  const [selectedTable, setSelectedTable] = useState<string | null>(null);
  const [selectedTables, setSelectedTables] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [editingColumnIndex, setEditingColumnIndex] = useState<number | null>(null);
  const [editedDescriptions, setEditedDescriptions] = useState<{ [key: number]: string }>({});

  const [apiTables, setApiTables] = useState<string[]>([]);
  const [apiTablesLoading, setApiTablesLoading] = useState(false);
  const [previewTableName, setPreviewTableName] = useState<string>('');
  const [previewColumns, setPreviewColumns] = useState<PreviewColumn[]>(DEFAULT_PREVIEW_COLUMNS);
  const [previewRows, setPreviewRows] = useState<string[][]>(DEFAULT_PREVIEW_ROWS);
  const [previewLoading, setPreviewLoading] = useState(false);
  const [extracting, setExtracting] = useState(false);

  const databases = mode === 'quick' && selectedDbId
    ? [{ name: 'PostgreSQL', schemas: [{ name: 'public', tables: apiTables.map((name) => ({ name, rows: '—', columns: 0 })) }] }]
    : MOCK_DATABASES;

  useEffect(() => {
    if (mode !== 'quick' || !selectedDbId) return;
    setApiTablesLoading(true);
    quickInsightsApi.getTables(selectedDbId)
      .then((res) => setApiTables(res.tables || []))
      .catch(() => setApiTables([]))
      .finally(() => setApiTablesLoading(false));
  }, [mode, selectedDbId]);

  useEffect(() => {
    if (mode !== 'quick' || !selectedDbId || selectedTables.length === 0) {
      setPreviewTableName('');
      setPreviewColumns(DEFAULT_PREVIEW_COLUMNS);
      setPreviewRows(DEFAULT_PREVIEW_ROWS);
      return;
    }
    const tableForPreview = selectedTables[0];
    setPreviewTableName(tableForPreview);
    setPreviewLoading(true);
    Promise.all([
      quickInsightsApi.getMetadataColumns(selectedDbId, tableForPreview),
      quickInsightsApi.getSampleData({ db_id: selectedDbId, table_names: tableForPreview, limit: 4 }),
    ])
      .then(([colsRes, sampleRes]) => {
        const first = Array.isArray(colsRes) ? colsRes[0] : colsRes;
        const colList = first?.columns ?? [];
        setPreviewColumns(
          colList.map((c: { column_name: string; description?: string }) => ({
            name: c.column_name,
            type: 'text',
            sample: '',
            description: c.description || '',
            category: 'Metadata',
          }))
        );
        const sample = Array.isArray(sampleRes) ? sampleRes[0] : null;
        const rows: string[][] = (sample?.rows || []).map((r: Record<string, unknown>) =>
          Object.values(r).map((v) => (v != null ? String(v) : ''))
        );
        setPreviewRows(rows);
      })
      .catch(() => {
        setPreviewColumns(DEFAULT_PREVIEW_COLUMNS);
        setPreviewRows(DEFAULT_PREVIEW_ROWS);
      })
      .finally(() => setPreviewLoading(false));
  }, [mode, selectedDbId, selectedTables.length > 0 ? selectedTables[0] : '']);

  const MOCK_PREVIEW_DATA = {
    table: 'revenue_transactions',
    columns: [
      { 
        name: 'transaction_id', 
        type: 'integer', 
        sample: '10234',
        description: 'Unique identifier for each revenue transaction. Auto-incremented primary key used for tracking and referencing individual transactions across the system.',
        category: 'Identifiers'
      },
      { 
        name: 'customer_id', 
        type: 'integer', 
        sample: '5678',
        description: 'Foreign key linking to the customer table. Identifies which customer initiated this transaction for analytics and customer relationship management.',
        category: 'Identifiers'
      },
      { 
        name: 'order_id', 
        type: 'varchar', 
        sample: 'ORD-2026-00234',
        description: 'Unique order reference number linking transaction to the orders system. Used for order fulfillment tracking and reconciliation.',
        category: 'Identifiers'
      },
      { 
        name: 'invoice_number', 
        type: 'varchar', 
        sample: 'INV-2026-01-00234',
        description: 'Government-compliant invoice number for tax and accounting purposes. Follows sequential numbering for audit trails.',
        category: 'Identifiers'
      },
      { 
        name: 'reference_id', 
        type: 'varchar', 
        sample: 'REF-X7Y9Z2K4',
        description: 'External reference identifier for third-party integrations and payment gateway reconciliation.',
        category: 'Identifiers'
      },
      { 
        name: 'amount', 
        type: 'decimal', 
        sample: '₹548.00',
        description: 'Transaction amount in Indian Rupees (INR). Stores the monetary value with precision for accurate financial reporting and revenue calculations.',
        category: 'Financial'
      },
      { 
        name: 'tax_amount', 
        type: 'decimal', 
        sample: '₹98.64',
        description: 'Total tax amount applied to transaction including GST/IGST. Calculated based on applicable tax rates for compliance reporting.',
        category: 'Financial'
      },
      { 
        name: 'gst_rate', 
        type: 'decimal', 
        sample: '18.00',
        description: 'Goods and Services Tax rate percentage applied to this transaction. Varies by product category and location.',
        category: 'Financial'
      },
      { 
        name: 'cgst_amount', 
        type: 'decimal', 
        sample: '₹49.32',
        description: 'Central GST component for intra-state transactions. Split from total GST for government remittance and reporting.',
        category: 'Financial'
      },
      { 
        name: 'sgst_amount', 
        type: 'decimal', 
        sample: '₹49.32',
        description: 'State GST component for intra-state transactions. Remitted to state government as per GST compliance requirements.',
        category: 'Financial'
      },
      { 
        name: 'igst_amount', 
        type: 'decimal', 
        sample: '₹0.00',
        description: 'Integrated GST for inter-state transactions. Applied when supplier and customer are in different states.',
        category: 'Financial'
      },
      { 
        name: 'discount_amount', 
        type: 'decimal', 
        sample: '₹50.00',
        description: 'Total discount applied to transaction from promotions, coupons, or loyalty programs. Reduces gross transaction value.',
        category: 'Financial'
      },
      { 
        name: 'shipping_charges', 
        type: 'decimal', 
        sample: '₹40.00',
        description: 'Delivery and logistics charges added to order. Varies by location, weight, and delivery speed preferences.',
        category: 'Financial'
      },
      { 
        name: 'net_amount', 
        type: 'decimal', 
        sample: '₹538.00',
        description: 'Final amount after applying discounts but before taxes. Used for calculating commission and revenue share.',
        category: 'Financial'
      },
      { 
        name: 'gross_amount', 
        type: 'decimal', 
        sample: '₹598.00',
        description: 'Total transaction value including all charges and taxes. Final amount paid by customer.',
        category: 'Financial'
      },
      { 
        name: 'commission_amount', 
        type: 'decimal', 
        sample: '₹26.90',
        description: 'Platform commission earned from this transaction. Calculated as percentage of net transaction value.',
        category: 'Financial'
      },
      { 
        name: 'transaction_date', 
        type: 'timestamp', 
        sample: '2026-01-28 14:32:15',
        description: 'Date and time when the transaction was processed. Used for temporal analysis, reporting, and audit trails of revenue collection activities.',
        category: 'Temporal'
      },
      { 
        name: 'created_at', 
        type: 'timestamp', 
        sample: '2026-01-28 14:32:10',
        description: 'Record creation timestamp in the database. Used for data lineage tracking and debugging temporal data issues.',
        category: 'Temporal'
      },
      { 
        name: 'updated_at', 
        type: 'timestamp', 
        sample: '2026-01-28 14:32:18',
        description: 'Last modification timestamp for the transaction record. Tracks when status changes or updates were made.',
        category: 'Temporal'
      },
      { 
        name: 'payment_initiated_at', 
        type: 'timestamp', 
        sample: '2026-01-28 14:32:11',
        description: 'Timestamp when customer initiated payment process. Used to calculate payment completion time metrics.',
        category: 'Temporal'
      },
      { 
        name: 'payment_completed_at', 
        type: 'timestamp', 
        sample: '2026-01-28 14:32:15',
        description: 'Timestamp when payment was successfully processed and confirmed by payment gateway.',
        category: 'Temporal'
      },
      { 
        name: 'settlement_date', 
        type: 'date', 
        sample: '2026-01-30',
        description: 'Expected or actual date when funds will be settled to merchant account. T+2 days from transaction date.',
        category: 'Temporal'
      },
      { 
        name: 'fiscal_year', 
        type: 'varchar', 
        sample: '2025-26',
        description: 'Financial year for this transaction following Indian fiscal calendar (April to March). Used for annual reporting.',
        category: 'Temporal'
      },
      { 
        name: 'fiscal_quarter', 
        type: 'varchar', 
        sample: 'Q4',
        description: 'Quarter within the fiscal year (Q1-Q4). Enables quarterly revenue analysis and forecasting.',
        category: 'Temporal'
      },
      { 
        name: 'status', 
        type: 'varchar', 
        sample: 'completed',
        description: 'Current state of the transaction (e.g., completed, pending, failed). Enables filtering and monitoring of transaction lifecycles and payment flows.',
        category: 'Status'
      },
      { 
        name: 'payment_status', 
        type: 'varchar', 
        sample: 'success',
        description: 'Detailed payment processing status from gateway. Distinguishes between success, failure, timeout, and pending states.',
        category: 'Status'
      },
      { 
        name: 'settlement_status', 
        type: 'varchar', 
        sample: 'pending',
        description: 'Status of fund settlement to merchant account. Tracks from initiated through processing to settled or failed.',
        category: 'Status'
      },
      { 
        name: 'refund_status', 
        type: 'varchar', 
        sample: 'none',
        description: 'Indicates if transaction has been refunded (none, partial, full). Critical for revenue reconciliation.',
        category: 'Status'
      },
      { 
        name: 'fraud_check_status', 
        type: 'varchar', 
        sample: 'passed',
        description: 'Result of automated fraud detection systems. Transactions may be flagged for manual review or blocked.',
        category: 'Status'
      },
      { 
        name: 'payment_method', 
        type: 'varchar', 
        sample: 'credit_card',
        description: 'Method used for payment (e.g., credit_card, upi, net_banking, wallet). Helps analyze payment preferences and optimize gateway integrations.',
        category: 'Payment Details'
      },
      { 
        name: 'payment_provider', 
        type: 'varchar', 
        sample: 'Razorpay',
        description: 'Payment gateway or processor handling this transaction. Used for provider-wise success rate analysis.',
        category: 'Payment Details'
      },
      { 
        name: 'card_type', 
        type: 'varchar', 
        sample: 'Visa',
        description: 'Type of card used (Visa, Mastercard, RuPay, Amex). Applicable only for card-based transactions.',
        category: 'Payment Details'
      },
      { 
        name: 'card_last_four', 
        type: 'varchar', 
        sample: '4532',
        description: 'Last four digits of card number for reference. Masked for PCI compliance while enabling customer support.',
        category: 'Payment Details'
      },
      { 
        name: 'bank_name', 
        type: 'varchar', 
        sample: 'HDFC Bank',
        description: 'Issuing bank for card or net banking transactions. Used for bank-wise success rate optimization.',
        category: 'Payment Details'
      },
      { 
        name: 'upi_id', 
        type: 'varchar', 
        sample: 'user@oksbi',
        description: 'Masked UPI ID used for payment. Stored for transaction reconciliation and customer service.',
        category: 'Payment Details'
      },
      { 
        name: 'wallet_type', 
        type: 'varchar', 
        sample: 'Paytm',
        description: 'Digital wallet service used (Paytm, PhonePe, Google Pay, etc.). Tracks wallet payment adoption.',
        category: 'Payment Details'
      },
      { 
        name: 'gateway_transaction_id', 
        type: 'varchar', 
        sample: 'pay_JmNk7xHzPqR234',
        description: 'Unique transaction identifier from payment gateway. Essential for reconciliation and dispute resolution.',
        category: 'Payment Details'
      },
      { 
        name: 'authorization_code', 
        type: 'varchar', 
        sample: 'AUTH123456',
        description: 'Authorization code from card network or bank. Proves transaction approval by issuing authority.',
        category: 'Payment Details'
      },
      { 
        name: 'customer_email', 
        type: 'varchar', 
        sample: 'customer@email.com',
        description: 'Email address of customer who made the transaction. Used for receipts, notifications, and marketing.',
        category: 'Customer Info'
      },
      { 
        name: 'customer_phone', 
        type: 'varchar', 
        sample: '+91-9876543210',
        description: 'Contact phone number of customer. Used for order updates, delivery notifications, and support.',
        category: 'Customer Info'
      },
      { 
        name: 'customer_name', 
        type: 'varchar', 
        sample: 'Rajesh Kumar',
        description: 'Full name of customer as provided during checkout. Used for invoice generation and delivery.',
        category: 'Customer Info'
      },
      { 
        name: 'billing_address', 
        type: 'text', 
        sample: '123, MG Road, Bangalore',
        description: 'Complete billing address for invoice and tax compliance. Required for GST and legal documentation.',
        category: 'Customer Info'
      },
      { 
        name: 'shipping_address', 
        type: 'text', 
        sample: '456, Koramangala, Bangalore',
        description: 'Delivery address for order fulfillment. May differ from billing address for gift orders.',
        category: 'Customer Info'
      },
      { 
        name: 'customer_city', 
        type: 'varchar', 
        sample: 'Bangalore',
        description: 'City of customer for geographic analysis and regional marketing campaigns.',
        category: 'Customer Info'
      },
      { 
        name: 'customer_state', 
        type: 'varchar', 
        sample: 'Karnataka',
        description: 'State of customer. Critical for GST calculations (CGST+SGST vs IGST) and regional reporting.',
        category: 'Customer Info'
      },
      { 
        name: 'customer_pincode', 
        type: 'varchar', 
        sample: '560001',
        description: 'Postal code for precise location targeting and logistics optimization.',
        category: 'Customer Info'
      },
      { 
        name: 'customer_country', 
        type: 'varchar', 
        sample: 'India',
        description: 'Country of customer. Important for international transactions and currency conversion.',
        category: 'Customer Info'
      },
      { 
        name: 'ip_address', 
        type: 'varchar', 
        sample: '103.45.67.89',
        description: 'IP address from which transaction was initiated. Used for fraud detection and geographic analysis.',
        category: 'Technical'
      },
      { 
        name: 'user_agent', 
        type: 'text', 
        sample: 'Mozilla/5.0...',
        description: 'Browser and device information from transaction. Helps optimize checkout experience by device type.',
        category: 'Technical'
      },
      { 
        name: 'device_type', 
        type: 'varchar', 
        sample: 'mobile',
        description: 'Type of device used (mobile, desktop, tablet). Analyzes checkout conversion by platform.',
        category: 'Technical'
      },
      { 
        name: 'platform', 
        type: 'varchar', 
        sample: 'Android',
        description: 'Operating system or platform (iOS, Android, Windows, MacOS). Used for device-specific optimizations.',
        category: 'Technical'
      },
      { 
        name: 'session_id', 
        type: 'varchar', 
        sample: 'sess_abc123def456',
        description: 'Unique session identifier linking transaction to user browsing session. Enables funnel analysis.',
        category: 'Technical'
      },
      { 
        name: 'currency', 
        type: 'varchar', 
        sample: 'INR',
        description: 'Currency code for transaction (ISO 4217). Supports multi-currency operations and reporting.',
        category: 'Financial'
      },
      { 
        name: 'exchange_rate', 
        type: 'decimal', 
        sample: '1.00',
        description: 'Exchange rate applied if transaction currency differs from base currency. Locked at transaction time.',
        category: 'Financial'
      },
      { 
        name: 'notes', 
        type: 'text', 
        sample: 'Customer requested gift wrap',
        description: 'Additional notes or special instructions from customer. Used for order fulfillment and customer service.',
        category: 'Metadata'
      },
      { 
        name: 'is_test_transaction', 
        type: 'boolean', 
        sample: 'false',
        description: 'Indicates if this is a test/sandbox transaction. Excludes test data from production analytics and reporting.',
        category: 'Metadata'
      },
    ],
    rows: [
      ['10234', '5678', '₹548.00', '2026-01-28 14:32:15', 'completed', 'credit_card'],
      ['10235', '5679', '₹1,234.00', '2026-01-28 14:45:22', 'completed', 'upi'],
      ['10236', '5680', '₹892.00', '2026-01-28 15:02:18', 'pending', 'net_banking'],
      ['10237', '5681', '₹345.00', '2026-01-28 15:23:45', 'completed', 'wallet'],
    ]
  };

  const previewData = mode === 'quick' && selectedDbId
    ? { table: previewTableName, columns: previewColumns, rows: previewRows }
    : MOCK_PREVIEW_DATA;

  const toggleSchema = (schema: string) => {
    setExpandedSchemas(prev =>
      prev.includes(schema) ? prev.filter(s => s !== schema) : [...prev, schema]
    );
  };

  const toggleTable = (table: string) => {
    // For Quick Insights mode - allow multi-select
    if (mode === 'quick') {
      setSelectedTables(prev => {
        if (prev.includes(table)) {
          return prev.filter(t => t !== table);
        } else {
          return [...prev, table];
        }
      });
    } else if (mode === 'modeling') {
      setSelectedTables(prev => {
        if (prev.includes(table)) {
          return prev.filter(t => t !== table);
        } else {
          return [...prev, table];
        }
      });
    }
  };

  const handleContinue = () => {
    if (mode === 'quick' && selectedDbId) {
      setExtracting(true);
      quickInsightsApi.extractMetadataByDbId(selectedDbId)
        .then((res) => onComplete(selectedTables, res.metadata_table_name, selectedDbId))
        .catch(() => onComplete(selectedTables, undefined, selectedDbId))
        .finally(() => setExtracting(false));
    } else {
      onComplete(selectedTables);
    }
  };

  const getTypeIcon = (type: string) => {
    if (type.includes('int')) return Hash;
    if (type.includes('timestamp') || type.includes('date')) return Calendar;
    if (type.includes('bool')) return ToggleLeft;
    return Type;
  };

  // Get unique categories
  const categories = ['All', ...Array.from(new Set(previewData.columns.map(col => col.category)))];

  // Filter columns based on search and category
  const filteredColumns = previewData.columns.filter(col => {
    const matchesSearch = col.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          col.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || col.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  // Get column count by category
  const getCategoryCount = (category: string) => {
    if (category === 'All') return previewData.columns.length;
    return previewData.columns.filter(col => col.category === category).length;
  };

  return (
    <div className="h-screen bg-[#FAFBFC] flex overflow-hidden">
      {/* Left Panel - Database Tree */}
      <motion.div
        initial={{ x: -300, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="w-80 bg-white border-r border-[#E5E9F0] flex flex-col"
      >
        {/* Header */}
        <div className="p-6 border-b border-[#E5E9F0]">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#0052FF] to-[#00A3FF] flex items-center justify-center">
              <Database className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-[#111827]">PostgreSQL</h2>
              <p className="text-xs text-[#9CA3AF]">prod-db-01</p>
            </div>
          </div>
          <Badge className="bg-[#D1FAE5] text-[#065F46] border-[#A7F3D0] text-xs">
            <Check className="w-3 h-3 mr-1" />
            Connected
          </Badge>
        </div>

        {/* Schema Tree */}
        <div className="flex-1 overflow-y-auto p-4">
          {mode === 'quick' && apiTablesLoading && (
            <div className="px-2 py-2 text-xs text-[#6B7280]">Loading tables...</div>
          )}
          {databases[0]?.schemas?.map((schema) => (
            <div key={schema.name} className="mb-2">
              {/* Schema Header */}
              <button
                onClick={() => toggleSchema(schema.name)}
                className="w-full flex items-center gap-2 px-2 py-1.5 rounded-lg hover:bg-[#F3F5F9] transition-colors group"
              >
                {expandedSchemas.includes(schema.name) ? (
                  <ChevronDown className="w-4 h-4 text-[#6B7280]" />
                ) : (
                  <ChevronRight className="w-4 h-4 text-[#6B7280]" />
                )}
                <Database className="w-4 h-4 text-[#9CA3AF]" />
                <span className="text-sm font-semibold text-[#374151]">{schema.name}</span>
                <span className="text-xs text-[#9CA3AF] ml-auto">{schema.tables.length}</span>
              </button>

              {/* Tables */}
              {expandedSchemas.includes(schema.name) && (
                <div className="ml-6 mt-1 space-y-0.5">
                  {schema.tables.map((table) => {
                    const isSelected = selectedTables.includes(table.name);
                    const isTransformed = transformedTables.includes(table.name);
                    return (
                      <button
                        key={table.name}
                        onClick={() => toggleTable(table.name)}
                        className={`w-full flex items-center gap-2 px-2 py-1.5 rounded-lg transition-all group ${
                          isSelected
                            ? 'bg-[#F0F4FF] border border-[#D0DFFF]'
                            : 'hover:bg-[#F3F5F9]'
                        }`}
                      >
                        <div className={`w-4 h-4 rounded border-2 flex items-center justify-center flex-shrink-0 ${
                          isSelected
                            ? 'bg-[#0052FF] border-[#0052FF]'
                            : 'border-[#D1D5DB] bg-white'
                        }`}>
                          {isSelected && <Check className="w-3 h-3 text-white" />}
                        </div>
                        <Table2 className={`w-3.5 h-3.5 ${
                          isSelected ? 'text-[#0052FF]' : 'text-[#9CA3AF]'
                        }`} />
                        <span className={`text-xs flex-1 text-left truncate ${
                          isSelected ? 'text-[#0052FF] font-semibold' : 'text-[#6B7280]'
                        }`}>
                          {table.name}
                        </span>
                        {isTransformed && (
                          <Badge className="bg-[#D1FAE5] text-[#065F46] border-[#A7F3D0] text-[10px] flex items-center gap-1">
                            <CheckCircle2 className="w-2.5 h-2.5" />
                            Ready
                          </Badge>
                        )}
                        {!isTransformed && (
                          <Badge className="bg-[#F3F5F9] text-[#9CA3AF] border-[#E5E9F0] text-[10px]">
                            {table.rows}
                          </Badge>
                        )}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Footer Stats */}
        <div className="p-4 border-t border-[#E5E9F0] bg-[#FAFBFC]">
          <div className="text-xs text-[#9CA3AF] mb-2">Selection Summary</div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-[#6B7280]">Tables selected</span>
            <span className="font-bold text-[#0052FF]">{selectedTables.length}</span>
          </div>
        </div>
      </motion.div>

      {/* Center Panel - Selected Tables & Joins */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="flex-1 overflow-y-auto p-6"
      >
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-[#111827] mb-2">Select Tables</h1>
          <p className="text-sm text-[#6B7280]">
            {mode === 'quick' 
              ? 'Select one or more tables from the connected database for analysis' 
              : 'Select tables and review AI-suggested relationships'
            }
          </p>
        </div>

        {/* Selected Tables */}
        <Card className="p-5 mb-6 border-[#E5E9F0]">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-[#111827]">{mode === 'quick' ? 'Selected Tables' : 'Selected Tables'}</h3>
            <Badge className="bg-[#F0F4FF] text-[#0052FF] border-[#D0DFFF]">
              {selectedTables.length} selected
            </Badge>
          </div>

          <div className="space-y-2">
            {selectedTables.length > 0 ? (
              selectedTables.map(table => (
                <div
                  key={table}
                  className="flex items-center gap-3 px-4 py-3 bg-[#FAFBFC] rounded-lg border border-[#E5E9F0]"
                >
                  <Table2 className="w-5 h-5 text-[#0052FF]" />
                  <div className="flex-1">
                    <div className="text-sm font-semibold text-[#111827]">{table}</div>
                    <div className="text-xs text-[#9CA3AF]">
                      {databases[0]?.schemas
                        ?.flatMap(s => s.tables)
                        ?.find(t => t.name === table)?.columns} columns •
                      {databases[0]?.schemas
                        ?.flatMap(s => s.tables)
                        ?.find(t => t.name === table)?.rows} rows
                    </div>
                  </div>
                  <button
                    onClick={() => toggleTable(table)}
                    className="text-xs text-[#EF4444] hover:text-[#DC2626] font-medium"
                  >
                    Remove
                  </button>
                </div>
              ))
            ) : (
              <div className="text-center py-8">
                <Table2 className="w-12 h-12 text-[#E5E9F0] mx-auto mb-3" />
                <p className="text-sm text-[#9CA3AF]">
                  Select tables from the left sidebar to continue
                </p>
              </div>
            )}
          </div>
        </Card>

        {/* Action Buttons */}
        <div className="flex items-center justify-between mt-6">
          {onBack && (
            <Button
              onClick={onBack}
              variant="outline"
              className="h-10"
            >
              <ChevronLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
          )}
          <div className="ml-auto flex items-center gap-3">
            <Button
              onClick={handleContinue}
              disabled={selectedTables.length === 0 || (mode === 'quick' && extracting)}
              className="h-10 px-6 bg-gradient-to-r from-[#0052FF] to-[#00A3FF] hover:from-[#0041CC] hover:to-[#0082CC] text-white font-semibold shadow-lg shadow-blue-500/30 disabled:opacity-40"
            >
              {mode === 'quick' && extracting ? 'Extracting metadata...' : (mode === 'modeling' ? 'Continue to Analysis' : 'Continue to Analysis')}
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </div>

        {/* Column Metadata - Live Preview */}
        {selectedTables.length > 0 && (
          <Card className="mt-6 p-6 border-[#E5E9F0]">
            <div className="flex items-center gap-2.5 mb-5">
              <Eye className="w-5 h-5 text-[#0052FF]" />
              <h3 className="text-base font-bold text-[#111827]">Live Preview</h3>
              <div className="ml-auto flex items-center gap-2">
                <Table2 className="w-4 h-4 text-[#9CA3AF]" />
                <span className="text-xs font-mono text-[#6B7280]">{previewData.table}</span>
              </div>
            </div>

            {/* Column Metadata */}
            <div className="mb-6">
              <div className="flex items-center justify-between mb-4">
                <div className="text-xs font-semibold text-[#9CA3AF] uppercase tracking-wider">
                  Column Metadata ({filteredColumns.length} of {previewData.columns.length})
                </div>
              </div>

              {/* Search and Filter Bar */}
              <div className="mb-4 space-y-3">
                {/* Search Bar */}
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-[#9CA3AF]" />
                  <input
                    type="text"
                    placeholder="Search columns by name or description..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-10 py-2.5 text-sm border border-[#E5E9F0] rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-[#0052FF]/20 focus:border-[#0052FF] transition-all"
                  />
                  {searchQuery && (
                    <button
                      onClick={() => setSearchQuery('')}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-[#9CA3AF] hover:text-[#6B7280] transition-colors"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>

                {/* Category Filter Chips */}
                <div className="flex items-center gap-2 flex-wrap">
                  <Filter className="w-4 h-4 text-[#9CA3AF]" />
                  {categories.map((category) => (
                    <button
                      key={category}
                      onClick={() => setSelectedCategory(category)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                        selectedCategory === category
                          ? 'bg-[#0052FF] text-white shadow-md shadow-blue-500/30'
                          : 'bg-white text-[#6B7280] border border-[#E5E9F0] hover:border-[#D0DFFF] hover:bg-[#F9FAFB]'
                      }`}
                    >
                      {category}
                      <span className={`ml-1.5 ${
                        selectedCategory === category ? 'text-white/80' : 'text-[#9CA3AF]'
                      }`}>
                        ({getCategoryCount(category)})
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Column Metadata Table */}
              <div className="overflow-hidden rounded-xl border border-[#E5E9F0]">
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="bg-[#F9FAFB] border-b border-[#E5E9F0]">
                        <th className="px-4 py-3 text-left text-xs font-semibold text-[#6B7280] uppercase tracking-wider">
                          Column Name
                        </th>
                        <th className="px-4 py-3 text-left text-xs font-semibold text-[#6B7280] uppercase tracking-wider">
                          Description
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-white">
                      {filteredColumns.map((col, index) => {
                        const TypeIcon = getTypeIcon(col.type);
                        const isEditing = editingColumnIndex === index;
                        return (
                          <tr 
                            key={index} 
                            className="border-b border-[#E5E9F0] last:border-0 hover:bg-[#F9FAFB] transition-colors group"
                          >
                            <td className="px-4 py-3 whitespace-nowrap align-top">
                              <div className="flex items-center gap-2">
                                <div className="w-7 h-7 rounded-lg bg-[#F9FAFB] border border-[#E5E9F0] flex items-center justify-center flex-shrink-0">
                                  <TypeIcon className="w-3.5 h-3.5 text-[#6B7280]" />
                                </div>
                                <span className="font-mono font-medium text-[#374151]">
                                  {col.name}
                                </span>
                              </div>
                            </td>
                            <td className="px-4 py-3 align-top">
                              <div className="flex items-start gap-2">
                                <div className="flex-1">
                                  {isEditing ? (
                                    <textarea
                                      value={editedDescriptions[index] !== undefined ? editedDescriptions[index] : col.description}
                                      onChange={(e) => setEditedDescriptions({ ...editedDescriptions, [index]: e.target.value })}
                                      rows={3}
                                      className="w-full px-3 py-2 text-xs border border-[#0052FF] rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-[#0052FF]/20 resize-none leading-relaxed text-[#374151]"
                                      autoFocus
                                    />
                                  ) : (
                                    <p className="text-xs text-[#6B7280] leading-relaxed">
                                      {editedDescriptions[index] !== undefined ? editedDescriptions[index] : col.description}
                                    </p>
                                  )}
                                  {isEditing && (
                                    <div className="mt-2 flex items-center gap-2">
                                      <button
                                        onClick={() => {
                                          setEditingColumnIndex(null);
                                        }}
                                        className="h-7 px-3 text-xs rounded-lg bg-[#0052FF] text-white hover:bg-[#0041CC] font-medium transition-colors flex items-center gap-1.5"
                                      >
                                        <Check className="w-3.5 h-3.5" />
                                        Save
                                      </button>
                                      <button
                                        onClick={() => {
                                          setEditedDescriptions({ ...editedDescriptions, [index]: col.description });
                                          setEditingColumnIndex(null);
                                        }}
                                        className="h-7 px-3 text-xs rounded-lg bg-white text-[#6B7280] border border-[#E5E9F0] hover:border-[#D0DFFF] hover:bg-[#F9FAFB] font-medium transition-colors flex items-center gap-1.5"
                                      >
                                        <X className="w-3.5 h-3.5" />
                                        Cancel
                                      </button>
                                    </div>
                                  )}
                                </div>
                                {!isEditing && (
                                  <button
                                    onClick={() => {
                                      setEditingColumnIndex(index);
                                      if (editedDescriptions[index] === undefined) {
                                        setEditedDescriptions({ ...editedDescriptions, [index]: col.description });
                                      }
                                    }}
                                    className="opacity-0 group-hover:opacity-100 transition-opacity h-7 w-7 rounded-lg flex items-center justify-center bg-white border border-[#E5E9F0] hover:border-[#0052FF] hover:bg-[#F0F4FF] text-[#6B7280] hover:text-[#0052FF]"
                                    title="Edit description"
                                  >
                                    <Pencil className="w-3.5 h-3.5" />
                                  </button>
                                )}
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Result Count */}
              {searchQuery || selectedCategory !== 'All' ? (
                <div className="mt-3 text-xs text-[#9CA3AF] text-center">
                  Showing {filteredColumns.length} of {previewData.columns.length} columns
                </div>
              ) : null}
            </div>

            {/* Sample Data */}
            <div>
              <div className="text-xs font-semibold text-[#9CA3AF] uppercase tracking-wider mb-4">
                Sample Data ({previewData.rows.length} rows)
              </div>
              <div className="overflow-x-auto rounded-xl border border-[#E5E9F0]">
                <table className="w-full text-xs">
                  <thead>
                    <tr className="bg-[#F9FAFB] border-b border-[#E5E9F0]">
                      {previewData.columns.slice(0, 6).map((col, idx) => (
                        <th 
                          key={idx} 
                          className="px-4 py-3 text-left font-semibold text-[#6B7280] font-mono text-xs whitespace-nowrap"
                        >
                          {col.name}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="bg-white">
                    {previewData.rows.map((row, rowIdx) => (
                      <tr 
                        key={rowIdx} 
                        className="border-b border-[#E5E9F0] last:border-0 hover:bg-[#F9FAFB] transition-colors"
                      >
                        {row.map((value, colIdx) => (
                          <td 
                            key={colIdx} 
                            className="px-4 py-3 text-[#374151] font-mono text-xs whitespace-nowrap"
                          >
                            {value}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="mt-3 text-xs text-[#9CA3AF] text-center">
                Showing {previewData.rows.length} rows
              </div>
            </div>
          </Card>
        )}
      </motion.div>
    </div>
  );
}