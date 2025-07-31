import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Calculator, TrendingDown } from "lucide-react";
import { swpInputSchema, type SwpInput, type SwpResult } from "@shared/schema";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";

interface SWPCalculatorProps {
  onCalculationComplete: (inputs: SwpInput, results: SwpResult) => void;
}

export function SWPCalculator({ onCalculationComplete }: SWPCalculatorProps) {
  const [isCalculating, setIsCalculating] = useState(false);

  const form = useForm<SwpInput>({
    resolver: zodResolver(swpInputSchema),
    defaultValues: {
      initialCorpus: 1000000,
      withdrawalAmount: 8000,
      frequency: "monthly",
      annualRate: 10,
    },
  });

  const calculationMutation = useMutation({
    mutationFn: async (data: SwpInput) => {
      const response = await apiRequest("POST", "/api/calculate/swp", data);
      return response.json();
    },
    onSuccess: (data) => {
      onCalculationComplete(data.inputs, data.results);
      setIsCalculating(false);
    },
    onError: (error) => {
      console.error("SWP calculation failed:", error);
      setIsCalculating(false);
    },
  });

  const onSubmit = (data: SwpInput) => {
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
          <div className="w-8 h-8 bg-destructive rounded-lg flex items-center justify-center">
            <TrendingDown className="w-4 h-4 text-destructive-foreground" />
          </div>
          <div>
            <CardTitle className="text-xl">SWP Calculator</CardTitle>
            <p className="text-sm text-muted-foreground">Plan your systematic withdrawal strategy</p>
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="p-6">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="initialCorpus"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Initial Investment Corpus</FormLabel>
                  <FormControl>
                    <div className="relative">
                      <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground">₹</span>
                      <Input
                        type="number"
                        placeholder="10,00,000"
                        className="pl-8"
                        {...field}
                        onChange={(e) => {
                          field.onChange(Number(e.target.value));
                          handleInputChange();
                        }}
                      />
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="withdrawalAmount"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Withdrawal Amount</FormLabel>
                  <FormControl>
                    <div className="relative">
                      <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground">₹</span>
                      <Input
                        type="number"
                        placeholder="8,000"
                        className="pl-8"
                        {...field}
                        onChange={(e) => {
                          field.onChange(Number(e.target.value));
                          handleInputChange();
                        }}
                      />
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="frequency"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Withdrawal Frequency</FormLabel>
                  <Select 
                    onValueChange={(value) => {
                      field.onChange(value);
                      handleInputChange();
                    }} 
                    defaultValue={field.value}
                  >
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select withdrawal frequency" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="monthly">Monthly</SelectItem>
                      <SelectItem value="quarterly">Quarterly</SelectItem>
                      <SelectItem value="annually">Annually</SelectItem>
                    </SelectContent>
                  </Select>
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
                        placeholder="10"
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
                  <FormMessage />
                </FormItem>
              )}
            />

            <Button 
              type="submit" 
              className="w-full bg-destructive hover:bg-destructive/90" 
              disabled={isCalculating || calculationMutation.isPending}
            >
              <Calculator className="w-4 h-4 mr-2" />
              {isCalculating || calculationMutation.isPending ? "Calculating..." : "Calculate SWP Duration"}
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
