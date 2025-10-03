import React from 'react';
import { XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import Icon from '../../../components/AppIcon';

const CarbonResults = ({ treeType, treeCount, calculations, language }) => {
  const getText = (key) => {
    const texts = {
      carbonResults: {
        en: 'Carbon Credit Results',
        hi: 'कार्बन क्रेडिट परिणाम',
        pa: 'ਕਾਰਬਨ ਕ੍ਰੈਡਿਟ ਨਤੀਜੇ'
      },
      annualCo2Absorption: {
        en: 'Annual CO₂ Absorption',
        hi: 'वार्षिक CO₂ अवशोषण',
        pa: 'ਸਾਲਾਨਾ CO₂ ਸੋਖਣਾ'
      },
      potentialEarnings: {
        en: 'Potential Annual Earnings',
        hi: 'संभावित वार्षिक आय',
        pa: 'ਸੰਭਾਵਿਤ ਸਾਲਾਨਾ ਕਮਾਈ'
      },
      totalTrees: {
        en: 'Total Trees',
        hi: 'कुल पेड़',
        pa: 'ਕੁੱਲ ਰੁੱਖ'
      },
      co2PerTree: {
        en: 'CO₂ per Tree',
        hi: 'CO₂ प्रति पेड़',
        pa: 'CO₂ ਪ੍ਰਤੀ ਰੁੱਖ'
      },
      kgPerYear: {
        en: 'kg/year',
        hi: 'किग्रा/वर्ष',
        pa: 'ਕਿਲੋ/ਸਾਲ'
      },
      tonnes: {
        en: 'tonnes',
        hi: 'टन',
        pa: 'ਟਨ'
      },
      projectedReturns: {
        en: 'Projected Returns Over Time',
        hi: 'समय के साथ अनुमानित रिटर्न',
        pa: 'ਸਮੇਂ ਦੇ ਨਾਲ ਅਨੁਮਾਨਿਤ ਰਿਟਰਨ'
      },
      year: {
        en: 'Year',
        hi: 'वर्ष',
        pa: 'ਸਾਲ'
      },
      earnings: {
        en: 'Earnings',
        hi: 'आय',
        pa: 'ਕਮਾਈ'
      },
      marketPriceRange: {
        en: 'Market Price Range',
        hi: 'बाज़ार मूल्य सीमा',
        pa: 'ਮਾਰਕੀਟ ਕੀਮਤ ਰੇਂਜ'
      },
      perTonneCo2: {
        en: 'per tonne CO₂',
        hi: 'प्रति टन CO₂',
        pa: 'ਪ੍ਰਤੀ ਟਨ CO₂'
      },
      lowPrice: {
        en: 'Low',
        hi: 'कम',
        pa: 'ਘੱਟ'
      },
      highPrice: {
        en: 'High',
        hi: 'उच्च',
        pa: 'ਉੱਚ'
      }
    };
    return texts?.[key]?.[language] || texts?.[key]?.en || '';
  };

  if (!calculations || treeCount === 0) {
    return (
      <div className="bg-card rounded-lg border border-border p-6 shadow-agricultural-sm">
        <h3 className="text-lg font-heading font-semibold text-foreground mb-4 flex items-center">
          <Icon name="BarChart3" size={20} className="mr-2 text-primary" />
          {getText('carbonResults')}
        </h3>
        <div className="text-center py-8 text-muted-foreground">
          <Icon name="Calculator" size={48} className="mx-auto mb-4 opacity-50" />
          <p>{language === 'hi' ? 'गणना के लिए पेड़ों की संख्या दर्ज करें' : 
              language === 'pa'? 'ਗਣਨਾ ਲਈ ਰੁੱਖਾਂ ਦੀ ਗਿਣਤੀ ਦਰਜ ਕਰੋ' : 'Enter tree count to see calculations'}</p>
        </div>
      </div>
    );
  }

  const projectionData = [
    { year: 1, earnings: calculations?.annualEarningsLow, earningsHigh: calculations?.annualEarningsHigh },
    { year: 2, earnings: calculations?.annualEarningsLow * 2, earningsHigh: calculations?.annualEarningsHigh * 2 },
    { year: 3, earnings: calculations?.annualEarningsLow * 3, earningsHigh: calculations?.annualEarningsHigh * 3 },
    { year: 4, earnings: calculations?.annualEarningsLow * 4, earningsHigh: calculations?.annualEarningsHigh * 4 },
    { year: 5, earnings: calculations?.annualEarningsLow * 5, earningsHigh: calculations?.annualEarningsHigh * 5 }
  ];

  return (
    <div className="bg-card rounded-lg border border-border p-6 shadow-agricultural-sm">
      <h3 className="text-lg font-heading font-semibold text-foreground mb-6 flex items-center">
        <Icon name="BarChart3" size={20} className="mr-2 text-primary" />
        {getText('carbonResults')}
      </h3>
      {/* Key Metrics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-primary/5 rounded-lg p-4 border border-primary/20">
          <div className="flex items-center justify-between mb-2">
            <Icon name="Trees" size={20} className="text-primary" />
            <span className="text-2xl font-bold text-primary">
              {treeCount?.toLocaleString('en-IN')}
            </span>
          </div>
          <div className="text-sm text-muted-foreground">{getText('totalTrees')}</div>
        </div>

        <div className="bg-success/5 rounded-lg p-4 border border-success/20">
          <div className="flex items-center justify-between mb-2">
            <Icon name="Leaf" size={20} className="text-success" />
            <span className="text-2xl font-bold text-success">
              {calculations?.totalCo2Absorption?.toFixed(1)}
            </span>
          </div>
          <div className="text-sm text-muted-foreground">
            {getText('annualCo2Absorption')} ({getText('tonnes')})
          </div>
        </div>

        <div className="bg-accent/5 rounded-lg p-4 border border-accent/20">
          <div className="flex items-center justify-between mb-2">
            <Icon name="IndianRupee" size={20} className="text-accent" />
            <span className="text-xl font-bold text-accent">
              ₹{calculations?.annualEarningsLow?.toLocaleString('en-IN')} - ₹{calculations?.annualEarningsHigh?.toLocaleString('en-IN')}
            </span>
          </div>
          <div className="text-sm text-muted-foreground">{getText('potentialEarnings')}</div>
        </div>
      </div>
      {/* Detailed Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <div className="space-y-4">
          <h4 className="font-heading font-semibold text-foreground">
            {language === 'hi' ? 'विस्तृत विवरण' : 
             language === 'pa'? 'ਵਿਸਤ੍ਰਿਤ ਵੇਰਵਾ' : 'Detailed Breakdown'}
          </h4>
          
          <div className="space-y-3">
            <div className="flex justify-between items-center py-2 border-b border-border">
              <span className="text-sm text-muted-foreground">{getText('co2PerTree')}</span>
              <span className="font-medium">{calculations?.co2PerTree} {getText('kgPerYear')}</span>
            </div>
            
            <div className="flex justify-between items-center py-2 border-b border-border">
              <span className="text-sm text-muted-foreground">
                {language === 'hi' ? 'कुल CO₂ अवशोषण' : 
                 language === 'pa'? 'ਕੁੱਲ CO₂ ਸੋਖਣਾ' : 'Total CO₂ Absorption'}
              </span>
              <span className="font-medium">
                {calculations?.totalCo2Absorption?.toFixed(1)} {getText('tonnes')}/year
              </span>
            </div>
            
            <div className="flex justify-between items-center py-2">
              <span className="text-sm text-muted-foreground">
                {language === 'hi' ? 'कार्बन क्रेडिट्स' : 
                 language === 'pa'? 'ਕਾਰਬਨ ਕ੍ਰੈਡਿਟਸ' : 'Carbon Credits'}
              </span>
              <span className="font-medium">
                {calculations?.totalCo2Absorption?.toFixed(1)} {language === 'hi' ? 'क्रेडिट्स/वर्ष' : 
                                                                language === 'pa'? 'ਕ੍ਰੈਡਿਟਸ/ਸਾਲ' : 'credits/year'}
              </span>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <h4 className="font-heading font-semibold text-foreground">{getText('marketPriceRange')}</h4>
          
          <div className="space-y-3">
            <div className="flex justify-between items-center py-2 border-b border-border">
              <span className="text-sm text-muted-foreground">{getText('lowPrice')}</span>
              <span className="font-medium text-warning">
                ₹{calculations?.pricePerTonneLow?.toLocaleString('en-IN')} {getText('perTonneCo2')}
              </span>
            </div>
            
            <div className="flex justify-between items-center py-2 border-b border-border">
              <span className="text-sm text-muted-foreground">{getText('highPrice')}</span>
              <span className="font-medium text-success">
                ₹{calculations?.pricePerTonneHigh?.toLocaleString('en-IN')} {getText('perTonneCo2')}
              </span>
            </div>
            
            <div className="bg-muted rounded-lg p-3">
              <div className="text-sm text-muted-foreground mb-1">
                {language === 'hi' ? 'औसत बाज़ार मूल्य' : 
                 language === 'pa'? 'ਔਸਤ ਮਾਰਕੀਟ ਕੀਮਤ' : 'Average Market Price'}
              </div>
              <div className="text-lg font-semibold text-foreground">
                ₹{((calculations?.pricePerTonneLow + calculations?.pricePerTonneHigh) / 2)?.toLocaleString('en-IN')} {getText('perTonneCo2')}
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Projection Chart */}
      <div className="space-y-4">
        <h4 className="font-heading font-semibold text-foreground">{getText('projectedReturns')}</h4>
        
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={projectionData}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
              <XAxis 
                dataKey="year" 
                stroke="var(--color-muted-foreground)"
                tick={{ fontSize: 12 }}
              />
              <YAxis 
                stroke="var(--color-muted-foreground)"
                tick={{ fontSize: 12 }}
                tickFormatter={(value) => `₹${(value / 1000)?.toFixed(0)}K`}
              />
              <Tooltip 
                formatter={(value, name) => [
                  `₹${value?.toLocaleString('en-IN')}`, 
                  name === 'earnings' ? getText('lowPrice') : getText('highPrice')
                ]}
                labelFormatter={(label) => `${getText('year')} ${label}`}
                contentStyle={{
                  backgroundColor: 'var(--color-card)',
                  border: '1px solid var(--color-border)',
                  borderRadius: '8px'
                }}
              />
              <Line 
                type="monotone" 
                dataKey="earnings" 
                stroke="var(--color-warning)" 
                strokeWidth={2}
                dot={{ fill: 'var(--color-warning)', strokeWidth: 2, r: 4 }}
              />
              <Line 
                type="monotone" 
                dataKey="earningsHigh" 
                stroke="var(--color-success)" 
                strokeWidth={2}
                dot={{ fill: 'var(--color-success)', strokeWidth: 2, r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default CarbonResults;