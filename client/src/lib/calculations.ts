import { SipInput, SipResult, SwpInput, SwpResult } from "@shared/schema";

export function calculateSIP(inputs: SipInput): SipResult {
  const { monthlyAmount, annualRate, years, months } = inputs;
  
  const totalMonths = years * 12 + months;
  const monthlyRate = annualRate / 100 / 12;
  
  // Calculate future value using SIP formula
  // FV = P × [((1 + r)^n - 1) / r] × (1 + r)
  const futureValue = monthlyAmount * 
    (((Math.pow(1 + monthlyRate, totalMonths) - 1) / monthlyRate) * (1 + monthlyRate));
  
  const totalInvested = monthlyAmount * totalMonths;
  const totalReturns = futureValue - totalInvested;
  
  // Generate yearly breakdown
  const yearlyBreakdown = [];
  let currentBalance = 0;
  let totalInvestedSoFar = 0;
  
  for (let year = 1; year <= Math.ceil(totalMonths / 12); year++) {
    const monthsInThisYear = Math.min(12, totalMonths - (year - 1) * 12);
    const yearlyInvestment = monthlyAmount * monthsInThisYear;
    totalInvestedSoFar += yearlyInvestment;
    
    // Calculate balance at end of this year
    const monthsCompleted = Math.min(year * 12, totalMonths);
    if (monthsCompleted > 0) {
      currentBalance = monthlyAmount * 
        (((Math.pow(1 + monthlyRate, monthsCompleted) - 1) / monthlyRate) * (1 + monthlyRate));
    }
    
    const returnsEarned = currentBalance - totalInvestedSoFar;
    
    yearlyBreakdown.push({
      year,
      invested: totalInvestedSoFar,
      returns: Math.max(0, returnsEarned),
      balance: currentBalance,
    });
  }
  
  return {
    totalInvested: Math.round(totalInvested),
    totalReturns: Math.round(totalReturns),
    finalAmount: Math.round(futureValue),
    yearlyBreakdown,
  };
}

export function calculateSWP(inputs: SwpInput): SwpResult {
  const { initialCorpus, withdrawalAmount, frequency, annualRate } = inputs;
  
  // Convert frequency to withdrawals per year
  const withdrawalsPerYear = frequency === "monthly" ? 12 : 
                           frequency === "quarterly" ? 4 : 1;
  
  const annualWithdrawal = withdrawalAmount * withdrawalsPerYear;
  const monthlyRate = annualRate / 100 / 12;
  
  // Calculate how long the corpus will last
  let remainingCorpus = initialCorpus;
  let totalWithdrawn = 0;
  let year = 0;
  const yearlyBreakdown = [];
  
  while (remainingCorpus > 0 && year < 100) { // Safety limit of 100 years
    year++;
    
    // Apply annual growth
    const growthForYear = remainingCorpus * (annualRate / 100);
    remainingCorpus += growthForYear;
    
    // Calculate withdrawal for this year
    const withdrawalThisYear = Math.min(annualWithdrawal, remainingCorpus);
    remainingCorpus -= withdrawalThisYear;
    totalWithdrawn += withdrawalThisYear;
    
    const isDepletionYear = remainingCorpus <= 0;
    
    yearlyBreakdown.push({
      year,
      withdrawn: withdrawalThisYear,
      balance: Math.max(0, remainingCorpus),
      isDepletionYear,
    });
    
    if (isDepletionYear) break;
  }
  
  // Calculate exact depletion point (including months)
  const depletionPoint = year;
  const totalDurationYears = Math.floor(depletionPoint);
  const totalDurationMonths = Math.round((depletionPoint - totalDurationYears) * 12);
  
  const totalDuration = `${totalDurationYears} years${totalDurationMonths > 0 ? ` ${totalDurationMonths} months` : ''}`;
  
  return {
    totalDuration,
    totalWithdrawn: Math.round(totalWithdrawn),
    depletionPoint,
    yearlyBreakdown,
  };
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatNumber(num: number): string {
  return new Intl.NumberFormat('en-IN').format(num);
}
