import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Calculator, TrendingUp } from "lucide-react";
import { sipInputSchema, type SipInput, type SipResult } from "@shared/schema";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";

interface SIPCalculatorProps {
  onCalculationComplete: (inputs: SipInput, results: SipResult) => void;
}

export function SIPCalculator({ onCalculationComplete }: SIPCalculatorProps) {
  const [isCalculating, setIsCalculating] = useState(false);

  const form = useForm<SipInput>({
    resolver: zodResolver(sipInputSchema),
    defaultValues: {
      monthlyAmount: 5000,
      annualRate: 12,
      years: 10,
      months: 0,
    },
  });

  const calculationMutation = useMutation({
    mutationFn: async (data: SipInput) => {
      const response = await apiRequest("POST", "/api/calculate/sip", data);
      return response.json();
    },
    onSuccess: (data) => {
      onCalculationComplete(data.inputs, data.results);
      setIsCalculating(false);
    },
    onError: (error) => {
      console.error("SIP calculation failed:", error);
      setIsCalculating(false);
    },
  });

  const onSubmit = (data: SipInput) => {
    setIsCalculating(true);
    calculationMutation.mutate(data);
  };

  // Real-time calculation on input change
  const handleInputChange = () => {
    const values = form.getValues();
    if (form.formState.isValid) {
      onSubmit(values);
    }
  };

  return (
    <Card className="w-full">
      <CardHeader className="border-b border-border">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <TrendingUp className="w-4 h-4 text-primary-foreground" />
          </div>
          <div>
            <CardTitle className="text-xl">SIP Calculator</CardTitle>
            <p className="text-sm text-muted-foreground">Calculate your systematic investment plan returns</p>
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="p-6">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="monthlyAmount"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Monthly Investment Amount</FormLabel>
                  <FormControl>
                    <div className="relative">
                      <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground">₹</span>
                      <Input
                        type="number"
                        placeholder="5,000"
                        className="pl-8"
                        {...field}
                        onChange={(e) => {
                          field.onChange(Number(e.target.value));
                          handleInputChange();
                        }}
                      />
                    </div>
                  </FormControl>
                  <p className="text-xs text-muted-foreground">Minimum: ₹500</p>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="annualRate"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Expected Annual Return</FormLabel>
                  <FormControl>
                    <div className="relative">
                      <Input
                        type="number"
                        placeholder="12"
                        step="0.1"
                        className="pr-8"
                        {...field}
                        onChange={(e) => {
                          field.onChange(Number(e.target.value));
                          handleInputChange();
                        }}
                      />
                      <span className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground">%</span>
                    </div>
                  </FormControl>
                  <p className="text-xs text-muted-foreground">Typical range: 8% - 15%</p>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div>
              <FormLabel className="text-sm font-medium">Investment Duration</FormLabel>
              <div className="grid grid-cols-2 gap-4 mt-2">
                <FormField
                  control={form.control}
                  name="years"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-xs text-muted-foreground">Years</FormLabel>
                      <FormControl>
                        <Input
                          type="number"
                          placeholder="10"
                          min="0"
                          {...field}
                          onChange={(e) => {
                            field.onChange(Number(e.target.value));
                            handleInputChange();
                          }}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="months"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-xs text-muted-foreground">Months</FormLabel>
                      <FormControl>
                        <Input
                          type="number"
                          placeholder="0"
                          min="0"
                          max="11"
                          {...field}
                          onChange={(e) => {
                            field.onChange(Number(e.target.value));
                            handleInputChange();
                          }}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            </div>

            <Button 
              type="submit" 
              className="w-full" 
              disabled={isCalculating || calculationMutation.isPending}
            >
              <Calculator className="w-4 h-4 mr-2" />
              {isCalculating || calculationMutation.isPending ? "Calculating..." : "Calculate SIP Returns"}
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
