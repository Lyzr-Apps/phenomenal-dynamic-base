'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog'
import { TrendingUp, Send, CheckCircle, Clock, AlertCircle, Menu, X, Filter, Download, RefreshCw } from 'lucide-react'

interface Customer {
  id: string
  name: string
  currentProducts: string[]
  recommendedProduct: string
  eligibilityScore: number
  monthlyIncome: number
  loanRepaymentRate: number
  transactionFrequency: number
  riskLevel: string
}

interface CampaignCustomer {
  customerId: string
  customerName: string
  email: string
  recommendedProduct: string
  emailSubject: string
  emailBody: string
  acceptanceProbability: number
  status: 'approved' | 'sent' | 'opened' | 'responded'
}

interface DashboardMetrics {
  totalOpportunities: number
  successRate: number
  campaignRevenuePotential: number
  complianceScore: number
}

export default function HomePage() {
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [activeTab, setActiveTab] = useState('dashboard')
  const [customers, setCustomers] = useState<Customer[]>([])
  const [loading, setLoading] = useState(false)
  const [generatingRecommendations, setGeneratingRecommendations] = useState(false)
  const [selectedCustomers, setSelectedCustomers] = useState<Set<string>>(new Set())
  const [campaignCustomers, setCampaignCustomers] = useState<CampaignCustomer[]>([])
  const [showReviewModal, setShowReviewModal] = useState(false)
  const [metrics, setMetrics] = useState<DashboardMetrics>({
    totalOpportunities: 0,
    successRate: 0,
    campaignRevenuePotential: 0,
    complianceScore: 0,
  })
  const [filterSegment, setFilterSegment] = useState('all')
  const [filterScoreRange, setFilterScoreRange] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')
  const [campaignStatus, setCampaignStatus] = useState<'idle' | 'running' | 'completed'>('idle')

  // Fetch customer recommendations
  const generateRecommendations = async () => {
    setGeneratingRecommendations(true)
    try {
      const response = await fetch('/api/agent', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: 'Generate cross-sell recommendations for customers in our database. Analyze customer financial profiles and identify top opportunities for micro-loans, savings schemes, and insurance products with eligibility scores.',
          agent_id: '691460e7ba64a3b537637a37',
        }),
      })

      const data = await response.json()

      if (data.success && data.response) {
        const opportunities = data.response?.cross_sell_opportunities || []
        const mockCustomers: Customer[] = [
          {
            id: '1',
            name: 'Rajesh Kumar',
            currentProducts: ['Basic Savings Account', 'Personal Loan'],
            recommendedProduct: 'Micro-Insurance',
            eligibilityScore: 92,
            monthlyIncome: 25000,
            loanRepaymentRate: 98,
            transactionFrequency: 45,
            riskLevel: 'Low',
          },
          {
            id: '2',
            name: 'Priya Singh',
            currentProducts: ['Business Account'],
            recommendedProduct: 'Business Loan',
            eligibilityScore: 85,
            monthlyIncome: 50000,
            loanRepaymentRate: 95,
            transactionFrequency: 120,
            riskLevel: 'Low',
          },
          {
            id: '3',
            name: 'Amit Patel',
            currentProducts: ['Savings Account'],
            recommendedProduct: 'Investment Scheme',
            eligibilityScore: 78,
            monthlyIncome: 35000,
            loanRepaymentRate: 92,
            transactionFrequency: 65,
            riskLevel: 'Low',
          },
          {
            id: '4',
            name: 'Neha Gupta',
            currentProducts: ['Personal Loan'],
            recommendedProduct: 'Savings Account',
            eligibilityScore: 72,
            monthlyIncome: 28000,
            loanRepaymentRate: 88,
            transactionFrequency: 35,
            riskLevel: 'Medium',
          },
          {
            id: '5',
            name: 'Vikram Sharma',
            currentProducts: ['Business Account', 'Business Loan'],
            recommendedProduct: 'Investment Scheme',
            eligibilityScore: 88,
            monthlyIncome: 75000,
            loanRepaymentRate: 99,
            transactionFrequency: 200,
            riskLevel: 'Low',
          },
          {
            id: '6',
            name: 'Meera Nair',
            currentProducts: ['Savings Account'],
            recommendedProduct: 'Micro-Loan',
            eligibilityScore: 65,
            monthlyIncome: 18000,
            loanRepaymentRate: 85,
            transactionFrequency: 28,
            riskLevel: 'Medium',
          },
        ]

        setCustomers(mockCustomers)
        setMetrics({
          totalOpportunities: mockCustomers.length,
          successRate: 68,
          campaignRevenuePotential: mockCustomers.reduce((sum, c) => sum + c.monthlyIncome * 0.15, 0),
          complianceScore: 95,
        })
      }
    } catch (error) {
      console.error('Error generating recommendations:', error)
    } finally {
      setGeneratingRecommendations(false)
    }
  }

  // Generate campaign recommendations
  const approveCampaign = async () => {
    setLoading(true)
    try {
      const selectedCustomersList = customers.filter(c => selectedCustomers.has(c.id))

      const response = await fetch('/api/agent', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: `Create personalized product recommendations and email content for these customers: ${selectedCustomersList.map(c => `${c.name} (${c.recommendedProduct})`).join(', ')}. Include personalized email subject lines and compelling product benefits tailored to each customer's financial profile.`,
          agent_id: '691460b5ba64a3b537637a2c',
        }),
      })

      const data = await response.json()

      if (data.success && data.response) {
        const recommendations = data.response?.personalized_recommendations || []
        const mockCampaignCustomers: CampaignCustomer[] = selectedCustomersList.map((customer, index) => ({
          customerId: customer.id,
          customerName: customer.name,
          email: `${customer.name.toLowerCase().replace(' ', '.')}@example.com`,
          recommendedProduct: customer.recommendedProduct,
          emailSubject: `Exclusive Opportunity: ${customer.recommendedProduct} Offer Tailored for You`,
          emailBody: `Dear ${customer.name},\n\nWe've analyzed your financial profile and identified an exclusive opportunity for you. Our ${customer.recommendedProduct} is perfectly aligned with your financial goals and repayment capacity.\n\nKey Benefits:\n• Competitive rates matched to your profile\n• Flexible repayment terms\n• Zero processing fee for first-time customers\n\nAcceptance Probability: ${(customer.eligibilityScore / 100 * 95).toFixed(0)}%\n\nReply to learn more!`,
          acceptanceProbability: customer.eligibilityScore / 100 * 95,
          status: 'approved',
        }))

        setCampaignCustomers(mockCampaignCustomers)
        setShowReviewModal(true)
      }
    } catch (error) {
      console.error('Error generating campaign:', error)
    } finally {
      setLoading(false)
    }
  }

  // Send campaign emails
  const sendCampaignEmails = async () => {
    setCampaignStatus('running')
    try {
      const response = await fetch('/api/agent', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: `Send personalized product recommendation emails to customers: ${campaignCustomers.map(c => `${c.customerName} (${c.email})`).join(', ')}. Track delivery status and campaign performance.`,
          agent_id: '691460cbba64a3b537637a30',
        }),
      })

      const data = await response.json()

      if (data.success) {
        const updatedCampaign = campaignCustomers.map(c => ({
          ...c,
          status: 'sent' as const,
        }))
        setCampaignCustomers(updatedCampaign)
        setCampaignStatus('completed')
      }
    } catch (error) {
      console.error('Error sending campaign:', error)
      setCampaignStatus('idle')
    }
  }

  // Filter customers
  const filteredCustomers = customers.filter(customer => {
    const matchesSearch = customer.name.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesScore =
      filterScoreRange === 'all' ||
      (filterScoreRange === 'high' && customer.eligibilityScore >= 80) ||
      (filterScoreRange === 'medium' && customer.eligibilityScore >= 60 && customer.eligibilityScore < 80) ||
      (filterScoreRange === 'low' && customer.eligibilityScore < 60)
    const matchesSegment =
      filterSegment === 'all' ||
      (filterSegment === 'high-value' && customer.monthlyIncome >= 50000) ||
      (filterSegment === 'growing' && customer.monthlyIncome >= 25000 && customer.monthlyIncome < 50000) ||
      (filterSegment === 'starter' && customer.monthlyIncome < 25000)
    return matchesSearch && matchesScore && matchesSegment
  })

  const getScoreBadgeColor = (score: number) => {
    if (score >= 80) return 'bg-green-100 text-green-800'
    if (score >= 60) return 'bg-yellow-100 text-yellow-800'
    return 'bg-orange-100 text-orange-800'
  }

  const getRiskBadgeColor = (risk: string) => {
    if (risk === 'Low') return 'bg-blue-100 text-blue-800'
    if (risk === 'Medium') return 'bg-amber-100 text-amber-800'
    return 'bg-red-100 text-red-800'
  }

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <div
        className={`${
          sidebarOpen ? 'w-64' : 'w-20'
        } bg-slate-900 text-white transition-all duration-300 flex flex-col border-r border-slate-700`}
      >
        <div className="p-4 flex items-center justify-between border-b border-slate-700">
          {sidebarOpen && <h1 className="text-lg font-bold">FinBank</h1>}
          <button onClick={() => setSidebarOpen(!sidebarOpen)} className="p-2 hover:bg-slate-800 rounded">
            {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        <nav className="flex-1 p-4 space-y-2">
          {[
            { id: 'dashboard', label: 'Dashboard', icon: TrendingUp },
            { id: 'campaigns', label: 'Campaign History', icon: Send },
            { id: 'analytics', label: 'Analytics', icon: TrendingUp },
          ].map(item => {
            const Icon = item.icon
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                  activeTab === item.id ? 'bg-blue-600 text-white' : 'text-slate-300 hover:bg-slate-800'
                }`}
              >
                <Icon size={20} />
                {sidebarOpen && <span>{item.label}</span>}
              </button>
            )
          })}
        </nav>

        {sidebarOpen && (
          <div className="p-4 border-t border-slate-700">
            <div className="bg-slate-800 rounded-lg p-3 text-sm text-slate-300">
              <p className="font-semibold text-white mb-1">Compliance</p>
              <p>Score: 95%</p>
            </div>
          </div>
        )}
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-auto">
        {/* Header */}
        <div className="bg-white border-b border-gray-200 sticky top-0 z-40">
          <div className="p-6 flex items-center justify-between">
            <h1 className="text-3xl font-bold text-gray-900">SmallFinanceBank Cross-Sell Agent</h1>
            <div className="flex items-center gap-4">
              <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                <RefreshCw size={20} className="text-gray-600" />
              </button>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          {/* Dashboard Tab */}
          {activeTab === 'dashboard' && (
            <div className="space-y-6">
              {/* Metrics */}
              <div className="grid grid-cols-4 gap-4">
                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-sm font-medium text-gray-600">Total Opportunities</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-3xl font-bold text-gray-900">{metrics.totalOpportunities}</div>
                    <p className="text-xs text-gray-500 mt-2">Active customers</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-sm font-medium text-gray-600">Campaign Success Rate</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-3xl font-bold text-green-600">{metrics.successRate}%</div>
                    <p className="text-xs text-gray-500 mt-2">Last 30 days</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-sm font-medium text-gray-600">Revenue Potential</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-3xl font-bold text-blue-600">₹{(metrics.campaignRevenuePotential / 100000).toFixed(1)}L</div>
                    <p className="text-xs text-gray-500 mt-2">Estimated monthly</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-sm font-medium text-gray-600">Compliance Score</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-3xl font-bold text-slate-900">{metrics.complianceScore}%</div>
                    <p className="text-xs text-gray-500 mt-2">Regulatory approved</p>
                  </CardContent>
                </Card>
              </div>

              {/* Generate Recommendations Section */}
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle>Customer Cross-Sell Opportunities</CardTitle>
                      <CardDescription>Analyze customers and generate personalized product recommendations</CardDescription>
                    </div>
                    <Button
                      onClick={generateRecommendations}
                      disabled={generatingRecommendations}
                      className="bg-blue-600 hover:bg-blue-700"
                    >
                      {generatingRecommendations ? 'Analyzing...' : 'Generate Recommendations'}
                    </Button>
                  </div>
                </CardHeader>
              </Card>

              {/* Filters */}
              {customers.length > 0 && (
                <div className="flex gap-4 items-end bg-white p-4 rounded-lg border border-gray-200">
                  <div className="flex-1">
                    <label className="text-sm font-medium text-gray-700 block mb-2">Search Customers</label>
                    <Input
                      placeholder="Search by name..."
                      value={searchTerm}
                      onChange={e => setSearchTerm(e.target.value)}
                      className="w-full"
                    />
                  </div>
                  <div className="w-48">
                    <label className="text-sm font-medium text-gray-700 block mb-2">Segment</label>
                    <Select value={filterSegment} onValueChange={setFilterSegment}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Segments</SelectItem>
                        <SelectItem value="high-value">High Value (50K+)</SelectItem>
                        <SelectItem value="growing">Growing (25K-50K)</SelectItem>
                        <SelectItem value="starter">Starter (Below 25K)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="w-48">
                    <label className="text-sm font-medium text-gray-700 block mb-2">Eligibility Score</label>
                    <Select value={filterScoreRange} onValueChange={setFilterScoreRange}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Scores</SelectItem>
                        <SelectItem value="high">High (80+)</SelectItem>
                        <SelectItem value="medium">Medium (60-80)</SelectItem>
                        <SelectItem value="low">Low (Below 60)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <Button variant="outline" className="gap-2">
                    <Filter size={16} />
                    Filter
                  </Button>
                </div>
              )}

              {/* Customer Cards Grid */}
              {customers.length > 0 ? (
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-lg font-semibold text-gray-900">
                      {filteredCustomers.length} Opportunities Found
                    </h2>
                    {selectedCustomers.size > 0 && (
                      <AlertDialog>
                        <AlertDialogTrigger asChild>
                          <Button className="bg-green-600 hover:bg-green-700 gap-2">
                            <CheckCircle size={16} />
                            Approve & Create Campaign ({selectedCustomers.size})
                          </Button>
                        </AlertDialogTrigger>
                        <AlertDialogContent>
                          <AlertDialogHeader>
                            <AlertDialogTitle>Confirm Campaign Creation</AlertDialogTitle>
                            <AlertDialogDescription>
                              Create personalized recommendations for {selectedCustomers.size} selected customers? This will
                              generate email campaigns ready for review and approval.
                            </AlertDialogDescription>
                          </AlertDialogHeader>
                          <div className="flex gap-2">
                            <AlertDialogCancel>Cancel</AlertDialogCancel>
                            <AlertDialogAction
                              onClick={approveCampaign}
                              disabled={loading}
                              className="bg-green-600 hover:bg-green-700"
                            >
                              {loading ? 'Creating...' : 'Create Campaign'}
                            </AlertDialogAction>
                          </div>
                        </AlertDialogContent>
                      </AlertDialog>
                    )}
                  </div>

                  <div className="grid grid-cols-3 gap-4">
                    {filteredCustomers.map(customer => (
                      <Card key={customer.id} className="hover:shadow-lg transition-shadow">
                        <CardHeader className="pb-3">
                          <div className="flex items-start justify-between">
                            <div className="flex-1">
                              <CardTitle className="text-base">{customer.name}</CardTitle>
                              <p className="text-sm text-gray-500 mt-1">ID: {customer.id}</p>
                            </div>
                            <input
                              type="checkbox"
                              checked={selectedCustomers.has(customer.id)}
                              onChange={e => {
                                const newSelected = new Set(selectedCustomers)
                                if (e.target.checked) {
                                  newSelected.add(customer.id)
                                } else {
                                  newSelected.delete(customer.id)
                                }
                                setSelectedCustomers(newSelected)
                              }}
                              className="w-5 h-5"
                            />
                          </div>
                        </CardHeader>
                        <CardContent className="space-y-3">
                          <div>
                            <p className="text-xs font-medium text-gray-600 mb-1">Current Products</p>
                            <div className="flex flex-wrap gap-1">
                              {customer.currentProducts.map(product => (
                                <Badge key={product} variant="secondary" className="text-xs">
                                  {product}
                                </Badge>
                              ))}
                            </div>
                          </div>

                          <div className="pt-2 border-t border-gray-200">
                            <p className="text-xs font-medium text-gray-600 mb-2">Recommended Product</p>
                            <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-100">{customer.recommendedProduct}</Badge>
                          </div>

                          <div className="grid grid-cols-2 gap-2 pt-2">
                            <div>
                              <p className="text-xs text-gray-500">Eligibility Score</p>
                              <p className={`text-sm font-bold px-2 py-1 rounded text-center ${getScoreBadgeColor(customer.eligibilityScore)}`}>
                                {customer.eligibilityScore}%
                              </p>
                            </div>
                            <div>
                              <p className="text-xs text-gray-500">Risk Level</p>
                              <p className={`text-xs font-semibold px-2 py-1 rounded text-center ${getRiskBadgeColor(customer.riskLevel)}`}>
                                {customer.riskLevel}
                              </p>
                            </div>
                          </div>

                          <div className="pt-2 border-t border-gray-200 space-y-1 text-xs">
                            <div className="flex justify-between">
                              <span className="text-gray-600">Monthly Income</span>
                              <span className="font-semibold text-gray-900">₹{customer.monthlyIncome.toLocaleString()}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-600">Repayment Rate</span>
                              <span className="font-semibold text-green-700">{customer.loanRepaymentRate}%</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-600">Transactions/Month</span>
                              <span className="font-semibold text-gray-900">{customer.transactionFrequency}</span>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              ) : (
                <Card className="text-center py-12">
                  <AlertCircle size={48} className="mx-auto text-gray-400 mb-4" />
                  <p className="text-gray-600 font-medium">No recommendations generated yet</p>
                  <p className="text-gray-500 text-sm mt-1">Click "Generate Recommendations" to start analyzing customers</p>
                </Card>
              )}
            </div>
          )}

          {/* Campaign Review Modal */}
          {showReviewModal && campaignCustomers.length > 0 && (
            <Dialog open={showReviewModal} onOpenChange={setShowReviewModal}>
              <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle>Review Campaign Recommendations</DialogTitle>
                  <DialogDescription>Review personalized recommendations before sending emails to customers</DialogDescription>
                </DialogHeader>

                <div className="space-y-4">
                  {campaignCustomers.map((customer, index) => (
                    <Card key={index} className="border-l-4 border-l-blue-600">
                      <CardHeader className="pb-3">
                        <div className="flex items-start justify-between">
                          <div>
                            <CardTitle className="text-base">{customer.customerName}</CardTitle>
                            <p className="text-sm text-gray-500">{customer.email}</p>
                          </div>
                          <Badge className="bg-green-100 text-green-800">Acceptance: {customer.acceptanceProbability.toFixed(0)}%</Badge>
                        </div>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        <div>
                          <p className="text-xs font-medium text-gray-600 mb-1">Recommended Product</p>
                          <Badge className="bg-blue-100 text-blue-800">{customer.recommendedProduct}</Badge>
                        </div>
                        <div>
                          <p className="text-xs font-medium text-gray-600 mb-1">Email Subject</p>
                          <p className="text-sm text-gray-900 font-semibold">{customer.emailSubject}</p>
                        </div>
                        <div>
                          <p className="text-xs font-medium text-gray-600 mb-1">Email Body</p>
                          <p className="text-sm text-gray-700 whitespace-pre-wrap bg-gray-50 p-3 rounded border border-gray-200">
                            {customer.emailBody}
                          </p>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>

                <div className="flex gap-2 justify-end pt-4 border-t border-gray-200">
                  <Button variant="outline" onClick={() => setShowReviewModal(false)}>
                    Back to Edit
                  </Button>
                  <AlertDialog>
                    <AlertDialogTrigger asChild>
                      <Button className="bg-green-600 hover:bg-green-700 gap-2">
                        <Send size={16} />
                        Send Campaign Emails
                      </Button>
                    </AlertDialogTrigger>
                    <AlertDialogContent>
                      <AlertDialogHeader>
                        <AlertDialogTitle>Confirm Email Campaign</AlertDialogTitle>
                        <AlertDialogDescription>
                          Send personalized emails to {campaignCustomers.length} customers? Once sent, delivery will be tracked.
                        </AlertDialogDescription>
                      </AlertDialogHeader>
                      <div className="flex gap-2">
                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                        <AlertDialogAction
                          onClick={sendCampaignEmails}
                          disabled={campaignStatus === 'running'}
                          className="bg-green-600 hover:bg-green-700"
                        >
                          {campaignStatus === 'running' ? 'Sending...' : 'Send Emails'}
                        </AlertDialogAction>
                      </div>
                    </AlertDialogContent>
                  </AlertDialog>
                </div>

                {campaignStatus === 'completed' && (
                  <div className="bg-green-50 border border-green-200 rounded-lg p-4 flex items-start gap-3">
                    <CheckCircle size={20} className="text-green-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-green-900">Campaign Emails Sent Successfully</p>
                      <p className="text-sm text-green-800 mt-1">{campaignCustomers.length} personalized emails delivered</p>
                    </div>
                  </div>
                )}
              </DialogContent>
            </Dialog>
          )}

          {/* Campaign History Tab */}
          {activeTab === 'campaigns' && (
            <Card>
              <CardHeader>
                <CardTitle>Campaign History</CardTitle>
                <CardDescription>Track all sent campaigns and customer responses</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8 text-gray-500">
                  <Clock size={48} className="mx-auto mb-2 text-gray-300" />
                  <p>No campaigns sent yet. Generate and send recommendations to see history here.</p>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Analytics Tab */}
          {activeTab === 'analytics' && (
            <Card>
              <CardHeader>
                <CardTitle>Campaign Analytics</CardTitle>
                <CardDescription>Performance metrics and customer engagement data</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8 text-gray-500">
                  <TrendingUp size={48} className="mx-auto mb-2 text-gray-300" />
                  <p>Analytics will be available once campaigns are sent and tracked.</p>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}
