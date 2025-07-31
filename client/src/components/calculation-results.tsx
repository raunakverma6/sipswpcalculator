import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { BarChart3, PieChart, Download, AlertTriangle, TrendingUp, TrendingDown } from "lucide-react";
import { SipInput, SipResult, SwpInput, SwpResult } from "@shared/schema";
import { formatCurrency } from "@/lib/calculations";
import { SIPGrowthChart, SIPBreakdownPieChart, SWPDepletionChart } from "./chart-components";
import { exportSIPToPDF, exportSWPToPDF, exportToCSV } from "@/lib/export-utils";

interface SIPResultsProps {
  inputs: SipInput;
  results: SipResult;
}

export function SIPResults({ inputs, results }: SIPResultsProps) {
  const handleExportPDF = () => {
    exportSIPToPDF(inputs, results);
  };

  const handleExportCSV = () => {
    exportToCSV(results.yearlyBreakdown, 'sip-yearly-breakdown.csv');
  };

  return (
    <Card className="w-full">
      <CardHeader className="border-b border-border">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <BarChart3 className="w-4 h-4 text-primary-foreground" />
            </div>
            <div>
              <CardTitle className="text-xl">Investment Summary</CardTitle>
              <p className="text-sm text-muted-foreground">Your wealth projection</p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <Badge variant="secondary" className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
              <TrendingUp className="w-3 h-3 mr-1" />
              SIP Active
            </Badge>
            <Button variant="outline" size="sm" onClick={handleExportPDF}>
              <Download className="w-4 h-4 mr-2" />
              PDF
            </Button>
            <Button variant="outline" size="sm" onClick={handleExportCSV}>
              <Download className="w-4 h-4 mr-2" />
              CSV
            </Button>
          </div>
        </div>
      </CardHeader>

      <CardContent className="p-6">
        {/* Key Metrics */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
          <div className="text-center p-4 bg-muted rounded-lg">
            <div className="text-2xl font-bold text-foreground">{formatCurrency(results.totalInvested)}</div>
            <div className="text-sm text-muted-foreground">Total Invested</div>
          </div>
          <div className="text-center p-4 bg-muted rounded-lg">
            <div className="text-2xl font-bold text-green-600">{formatCurrency(results.totalReturns)}</div>
            <div className="text-sm text-muted-foreground">Total Returns</div>
          </div>
          <div className="text-center p-4 bg-primary/10 rounded-lg">
            <div className="text-2xl font-bold text-primary">{formatCurrency(results.finalAmount)}</div>
            <div className="text-sm text-muted-foreground">Final Amount</div>
          </div>
        </div>

        {/* Charts and Breakdown */}
        <Tabs defaultValue="growth" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="growth">Growth Timeline</TabsTrigger>
            <TabsTrigger value="breakdown">Investment Split</TabsTrigger>
            <TabsTrigger value="table">Detailed Table</TabsTrigger>
          </TabsList>

          <TabsContent value="growth" className="space-y-4">
            <div className="bg-muted/50 rounded-lg p-4">
              <h4 className="text-lg font-semibold text-foreground mb-4">Growth Over Time</h4>
              <SIPGrowthChart data={results.yearlyBreakdown} />
            </div>
          </TabsContent>

          <TabsContent value="breakdown" className="space-y-4">
            <div className="bg-muted/50 rounded-lg p-4">
              <h4 className="text-lg font-semibold text-foreground mb-4">Investment Breakdown</h4>
              <SIPBreakdownPieChart 
                totalInvested={results.totalInvested} 
                totalReturns={results.totalReturns} 
              />
            </div>
          </TabsContent>

          <TabsContent value="table" className="space-y-4">
            <div className="bg-muted/50 rounded-lg p-4">
              <h4 className="text-lg font-semibold text-foreground mb-4">Year-wise Breakdown</h4>
              <div className="max-h-96 overflow-y-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Year</TableHead>
                      <TableHead className="text-right">Invested</TableHead>
                      <TableHead className="text-right">Returns</TableHead>
                      <TableHead className="text-right">Balance</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {results.yearlyBreakdown.map((row) => (
                      <TableRow key={row.year}>
                        <TableCell className="font-medium">{row.year}</TableCell>
                        <TableCell className="text-right">{formatCurrency(row.invested)}</TableCell>
                        <TableCell className="text-right text-green-600">{formatCurrency(row.returns)}</TableCell>
                        <TableCell className="text-right font-medium">{formatCurrency(row.balance)}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}

interface SWPResultsProps {
  inputs: SwpInput;
  results: SwpResult;
}

export function SWPResults({ inputs, results }: SWPResultsProps) {
  const handleExportPDF = () => {
    exportSWPToPDF(inputs, results);
  };

  const handleExportCSV = () => {
    exportToCSV(results.yearlyBreakdown, 'swp-yearly-breakdown.csv');
  };

  const isRisky = results.depletionPoint < 15; // Less than 15 years is considered risky

  return (
    <Card className="w-full">
      <CardHeader className="border-b border-border">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-destructive rounded-lg flex items-center justify-center">
              <TrendingDown className="w-4 h-4 text-destructive-foreground" />
            </div>
            <div>
              <CardTitle className="text-xl">Withdrawal Analysis</CardTitle>
              <p className="text-sm text-muted-foreground">Corpus depletion timeline</p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <Badge variant="destructive">
              <TrendingDown className="w-3 h-3 mr-1" />
              SWP Active
            </Badge>
            <Button variant="outline" size="sm" onClick={handleExportPDF}>
              <Download className="w-4 h-4 mr-2" />
              PDF
            </Button>
            <Button variant="outline" size="sm" onClick={handleExportCSV}>
              <Download className="w-4 h-4 mr-2" />
              CSV
            </Button>
          </div>
        </div>
      </CardHeader>

      <CardContent className="p-6">
        {/* Key Metrics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
          <div className="text-center p-4 bg-muted rounded-lg">
            <div className="text-2xl font-bold text-foreground">{results.totalDuration}</div>
            <div className="text-sm text-muted-foreground">Corpus Duration</div>
          </div>
          <div className="text-center p-4 bg-muted rounded-lg">
            <div className="text-2xl font-bold text-destructive">{formatCurrency(results.totalWithdrawn)}</div>
            <div className="text-sm text-muted-foreground">Total Withdrawn</div>
          </div>
        </div>

        {/* Risk Alert */}
        {isRisky && (
          <Alert className="mb-6 border-yellow-200 bg-yellow-50 dark:border-yellow-800 dark:bg-yellow-900/20">
            <AlertTriangle className="h-4 w-4 text-yellow-600 dark:text-yellow-400" />
            <AlertTitle className="text-yellow-800 dark:text-yellow-200">Sustainability Alert</AlertTitle>
            <AlertDescription className="text-yellow-700 dark:text-yellow-300">
              Your withdrawal rate may deplete the corpus faster during market downturns. 
              Consider reducing withdrawal amount by 10-15% for better sustainability.
            </AlertDescription>
          </Alert>
        )}

        {/* Charts and Breakdown */}
        <Tabs defaultValue="depletion" className="space-y-6">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="depletion">Depletion Timeline</TabsTrigger>
            <TabsTrigger value="table">Balance Evolution</TabsTrigger>
          </TabsList>

          <TabsContent value="depletion" className="space-y-4">
            <div className="bg-muted/50 rounded-lg p-4">
              <h4 className="text-lg font-semibold text-foreground mb-4">Corpus Depletion Timeline</h4>
              <SWPDepletionChart data={results.yearlyBreakdown} />
            </div>
          </TabsContent>

          <TabsContent value="table" className="space-y-4">
            <div className="bg-muted/50 rounded-lg p-4">
              <h4 className="text-lg font-semibold text-foreground mb-4">Year-wise Balance Evolution</h4>
              <div className="max-h-96 overflow-y-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Year</TableHead>
                      <TableHead className="text-right">Withdrawn</TableHead>
                      <TableHead className="text-right">Balance</TableHead>
                      <TableHead className="text-right">Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {results.yearlyBreakdown.map((row) => (
                      <TableRow key={row.year}>
                        <TableCell className="font-medium">{row.year}</TableCell>
                        <TableCell className="text-right text-destructive">{formatCurrency(row.withdrawn)}</TableCell>
                        <TableCell className="text-right">{formatCurrency(row.balance)}</TableCell>
                        <TableCell className="text-right">
                          {row.isDepletionYear ? (
                            <Badge variant="destructive">Depleted</Badge>
                          ) : (
                            <Badge variant="outline">Active</Badge>
                          )}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}
