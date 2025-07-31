import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calculator, Moon, Sun, Download, TrendingUp, TrendingDown, BarChart3, AlertTriangle } from "lucide-react";
import { SIPCalculator } from "@/components/sip-calculator";
import { SWPCalculator } from "@/components/swp-calculator";
import { SIPResults, SWPResults } from "@/components/calculation-results";
import { useTheme } from "@/components/theme-provider";
import { SipInput, SipResult, SwpInput, SwpResult } from "@shared/schema";
import { formatCurrency } from "@/lib/calculations";

export default function CalculatorPage() {
  const { theme, toggleTheme } = useTheme();
  const [activeTab, setActiveTab] = useState<"sip" | "swp">("sip");
  const [sipData, setSipData] = useState<{ inputs: SipInput; results: SipResult } | null>(null);
  const [swpData, setSwpData] = useState<{ inputs: SwpInput; results: SwpResult } | null>(null);

  const handleSIPCalculation = (inputs: SipInput, results: SipResult) => {
    setSipData({ inputs, results });
  };

  const handleSWPCalculation = (inputs: SwpInput, results: SwpResult) => {
    setSwpData({ inputs, results });
  };

  // Sample scenarios for comparison
  const scenarios = [
    {
      name: "Conservative",
      color: "blue",
      returnRate: 8,
      sipAmount: 5000,
      corpus: formatCurrency(915060),
    },
    {
      name: "Moderate",
      color: "green",
      returnRate: 12,
      sipAmount: 5000,
      corpus: formatCurrency(1161695),
      recommended: true,
    },
    {
      name: "Aggressive",
      color: "red",
      returnRate: 15,
      sipAmount: 5000,
      corpus: formatCurrency(1392683),
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card shadow-sm border-b border-border">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <Calculator className="w-5 h-5 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-foreground">SIP & SWP Calculator</h1>
                <p className="text-sm text-muted-foreground">Professional Financial Planning Tool</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <Button variant="outline" size="sm" onClick={toggleTheme}>
                {theme === "light" ? (
                  <Moon className="w-4 h-4" />
                ) : (
                  <Sun className="w-4 h-4" />
                )}
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Calculator Toggle */}
        <div className="mb-8">
          <div className="flex justify-center">
            <Tabs value={activeTab} onValueChange={(value) => setActiveTab(value as "sip" | "swp")}>
              <TabsList className="grid w-full grid-cols-2 max-w-md">
                <TabsTrigger value="sip" className="flex items-center space-x-2">
                  <TrendingUp className="w-4 h-4" />
                  <span>SIP Calculator</span>
                </TabsTrigger>
                <TabsTrigger value="swp" className="flex items-center space-x-2">
                  <TrendingDown className="w-4 h-4" />
                  <span>SWP Calculator</span>
                </TabsTrigger>
              </TabsList>
            </Tabs>
          </div>
        </div>

        {/* Main Calculator Section */}
        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          {activeTab === "sip" ? (
            <>
              <SIPCalculator onCalculationComplete={handleSIPCalculation} />
              {sipData && <SIPResults inputs={sipData.inputs} results={sipData.results} />}
            </>
          ) : (
            <>
              <SWPCalculator onCalculationComplete={handleSWPCalculation} />
              {swpData && <SWPResults inputs={swpData.inputs} results={swpData.results} />}
            </>
          )}
        </div>

        {/* Scenario Comparison */}
        <Card className="mb-12">
          <CardHeader>
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-purple-500 rounded-lg flex items-center justify-center">
                <BarChart3 className="w-4 h-4 text-white" />
              </div>
              <div>
                <CardTitle className="text-xl">Scenario Comparison</CardTitle>
                <p className="text-sm text-muted-foreground">Compare different investment strategies (10-year SIP)</p>
              </div>
            </div>
          </CardHeader>
          
          <CardContent>
            <div className="grid md:grid-cols-3 gap-6">
              {scenarios.map((scenario) => (
                <div
                  key={scenario.name}
                  className={`border rounded-lg p-4 ${
                    scenario.recommended 
                      ? "border-green-200 bg-green-50 dark:border-green-800 dark:bg-green-900/20" 
                      : "border-border"
                  }`}
                >
                  <div className="flex items-center space-x-2 mb-4">
                    <div 
                      className={`w-4 h-4 rounded-full ${
                        scenario.color === "blue" ? "bg-blue-500" :
                        scenario.color === "green" ? "bg-green-500" : "bg-red-500"
                      }`}
                    />
                    <h3 className="font-semibold text-foreground">{scenario.name}</h3>
                    {scenario.recommended && (
                      <span className="text-xs bg-green-100 dark:bg-green-800 text-green-700 dark:text-green-300 px-2 py-1 rounded">
                        Recommended
                      </span>
                    )}
                  </div>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Return Rate:</span>
                      <span className="text-foreground">{scenario.returnRate}%</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">SIP Amount:</span>
                      <span className="text-foreground">{formatCurrency(scenario.sipAmount)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">10Y Corpus:</span>
                      <span 
                        className={`font-semibold ${
                          scenario.color === "blue" ? "text-blue-600" :
                          scenario.color === "green" ? "text-green-600" : "text-red-600"
                        }`}
                      >
                        {scenario.corpus}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Disclaimer */}
        <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-6 text-center">
          <div className="flex items-start justify-center space-x-2 mb-2">
            <AlertTriangle className="w-5 h-5 text-yellow-600 dark:text-yellow-400 mt-0.5" />
            <div className="text-left">
              <p className="font-medium text-yellow-800 dark:text-yellow-200 mb-1">Important Disclaimer</p>
              <p className="text-sm text-yellow-700 dark:text-yellow-300">
                The calculations provided are for informational purposes only and should not be considered as financial advice. 
                Actual returns may vary based on market conditions, fund performance, and other factors. 
                Please consult with a qualified financial advisor before making investment decisions.
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
