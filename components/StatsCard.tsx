// components/StatsCard.tsx
import React from 'react';
import { cn } from '@/lib/utils';

interface StatsCardProps {
  title: string;
  value: string | number;
  description?: string;
  icon?: React.ReactNode;
  color?: 'blue' | 'green' | 'purple' | 'red' | 'yellow' | 'gray';
  trend?: {
    value: number;
    isPositive: boolean;
  };
}

export function StatsCard({ 
  title, 
  value, 
  description, 
  icon, 
  color = 'blue',
  trend 
}: StatsCardProps) {
  const colorClasses = {
    blue: {
      bg: 'bg-blue-50',
      text: 'text-blue-600',
      title: 'text-blue-900',
      border: 'border-blue-200',
      trendPositive: 'text-green-600',
      trendNegative: 'text-red-600',
    },
    green: {
      bg: 'bg-green-50',
      text: 'text-green-600',
      title: 'text-green-900',
      border: 'border-green-200',
      trendPositive: 'text-green-600',
      trendNegative: 'text-red-600',
    },
    purple: {
      bg: 'bg-purple-50',
      text: 'text-purple-600',
      title: 'text-purple-900',
      border: 'border-purple-200',
      trendPositive: 'text-green-600',
      trendNegative: 'text-red-600',
    },
    red: {
      bg: 'bg-red-50',
      text: 'text-red-600',
      title: 'text-red-900',
      border: 'border-red-200',
      trendPositive: 'text-green-600',
      trendNegative: 'text-red-600',
    },
    yellow: {
      bg: 'bg-yellow-50',
      text: 'text-yellow-600',
      title: 'text-yellow-900',
      border: 'border-yellow-200',
      trendPositive: 'text-green-600',
      trendNegative: 'text-red-600',
    },
    gray: {
      bg: 'bg-gray-50',
      text: 'text-gray-600',
      title: 'text-gray-900',
      border: 'border-gray-200',
      trendPositive: 'text-green-600',
      trendNegative: 'text-red-600',
    },
  };

  const currentColor = colorClasses[color];

  return (
    <div className={cn(
      currentColor.bg,
      currentColor.border,
      "border rounded-xl p-6 hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1"
    )}>
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <div className="flex items-center space-x-3 mb-3">
            {icon && (
              <div className={cn(
                "p-2 rounded-lg",
                currentColor.bg.replace('50', '100'),
                currentColor.text
              )}>
                {icon}
              </div>
            )}
            <p className={cn("text-sm font-semibold", currentColor.title)}>
              {title}
            </p>
          </div>
          
          <div className="flex items-baseline space-x-3">
            <p className={cn("text-3xl font-bold", currentColor.text)}>
              {value}
            </p>
            
            {trend && (
              <div className={cn(
                "flex items-center space-x-1 text-sm font-medium px-2 py-1 rounded-full",
                trend.isPositive ? currentColor.trendPositive : currentColor.trendNegative,
                trend.isPositive ? 'bg-green-50' : 'bg-red-50'
              )}>
                <span>{trend.isPositive ? '↗' : '↘'}</span>
                <span>{Math.abs(trend.value)}%</span>
              </div>
            )}
          </div>
          
          {description && (
            <p className={cn("text-sm mt-2 opacity-75", currentColor.title)}>
              {description}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}