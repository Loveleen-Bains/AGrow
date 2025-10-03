import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

const EducationalFAQ = ({ language }) => {
  const [openFAQ, setOpenFAQ] = useState(null);

  const getText = (key) => {
    const texts = {
      faqTitle: {
        en: 'Carbon Credit FAQ',
        hi: 'कार्बन क्रेडिट FAQ',
        pa: 'ਕਾਰਬਨ ਕ੍ਰੈਡਿਟ FAQ'
      },
      learnMore: {
        en: 'Learn about carbon credits and how they work',
        hi: 'कार्बन क्रेडिट और इसकी कार्यप्रणाली के बारे में जानें',
        pa: 'ਕਾਰਬਨ ਕ੍ਰੈਡਿਟ ਅਤੇ ਇਸਦੀ ਕਾਰਜਪ੍ਰਣਾਲੀ ਬਾਰੇ ਜਾਣੋ'
      }
    };
    return texts?.[key]?.[language] || texts?.[key]?.en || '';
  };

  const faqs = [
    {
      id: 1,
      question: language === 'hi' ? 'कार्बन क्रेडिट क्या है?' : 
                language === 'pa'? 'ਕਾਰਬਨ ਕ੍ਰੈਡਿਟ ਕੀ ਹੈ?' : 'What is a Carbon Credit?',
      answer: language === 'hi' ? 
        `कार्बन क्रेडिट एक प्रमाण पत्र है जो दिखाता है कि आपने वातावरण से 1 टन CO₂ हटाया है या उसका उत्सर्जन कम किया है।\n\nपेड़ लगाकर आप CO₂ को अवशोषित करते हैं और इसके बदले में कार्बन क्रेडिट प्राप्त करते हैं।\n\nये क्रेडिट्स कंपनियों को बेचे जा सकते हैं जो अपने कार्बन फुटप्रिंट को कम करना चाहती हैं।` :
        language === 'pa' ? 
        `ਕਾਰਬਨ ਕ੍ਰੈਡਿਟ ਇੱਕ ਪ੍ਰਮਾਣ ਪੱਤਰ ਹੈ ਜੋ ਦਿਖਾਉਂਦਾ ਹੈ ਕਿ ਤੁਸੀਂ ਵਾਤਾਵਰਣ ਤੋਂ 1 ਟਨ CO₂ ਹਟਾਇਆ ਹੈ ਜਾਂ ਇਸਦਾ ਨਿਕਾਸ ਘਟਾਇਆ ਹੈ।\n\nਰੁੱਖ ਲਗਾ ਕੇ ਤੁਸੀਂ CO₂ ਨੂੰ ਸੋਖਦੇ ਹੋ ਅਤੇ ਇਸਦੇ ਬਦਲੇ ਵਿੱਚ ਕਾਰਬਨ ਕ੍ਰੈਡਿਟ ਪ੍ਰਾਪਤ ਕਰਦੇ ਹੋ।\n\nਇਹ ਕ੍ਰੈਡਿਟਸ ਕੰਪਨੀਆਂ ਨੂੰ ਵੇਚੇ ਜਾ ਸਕਦੇ ਹਨ ਜੋ ਆਪਣਾ ਕਾਰਬਨ ਫੁੱਟਪ੍ਰਿੰਟ ਘਟਾਉਣਾ ਚਾਹੁੰਦੀਆਂ ਹਨ।` :
        `A carbon credit is a certificate that represents the removal or reduction of one tonne of CO₂ from the atmosphere.\n\nBy planting trees, you absorb CO₂ and earn carbon credits in return.\n\nThese credits can be sold to companies that want to reduce their carbon footprint.`
    },
    {
      id: 2,
      question: language === 'hi' ? 'पेड़ लगाकर कैसे पैसा कमाएं?' : 
                language === 'pa'? 'ਰੁੱਖ ਲਗਾ ਕੇ ਕਿਵੇਂ ਪੈਸਾ ਕਮਾਓ?' : 'How to earn money by planting trees?',
      answer: language === 'hi' ? 
        `1. उपयुक्त पेड़ चुनें (नीलगिरी, पॉप्लर)\n2. पेड़ों की संख्या और भूमि क्षेत्र की गणना करें\n3. कार्बन अवशोषण की मात्रा निकालें\n4. सत्यापित खरीदारों से संपर्क करें\n5. कार्बन क्रेडिट्स बेचें और भुगतान प्राप्त करें\n\nप्रति पेड़ सालाना ₹50-70 तक की कमाई हो सकती है।` :
        language === 'pa' ? 
        `1. ਢੁਕਵੇਂ ਰੁੱਖ ਚੁਣੋ (ਨੀਲਗਿਰੀ, ਪਾਪਲਰ)\n2. ਰੁੱਖਾਂ ਦੀ ਗਿਣਤੀ ਅਤੇ ਜ਼ਮੀਨ ਦੇ ਖੇਤਰ ਦੀ ਗਣਨਾ ਕਰੋ\n3. ਕਾਰਬਨ ਸੋਖਣ ਦੀ ਮਾਤਰਾ ਕੱਢੋ\n4. ਪ੍ਰਮਾਣਿਤ ਖਰੀਦਦਾਰਾਂ ਨਾਲ ਸੰਪਰਕ ਕਰੋ\n5. ਕਾਰਬਨ ਕ੍ਰੈਡਿਟਸ ਵੇਚੋ ਅਤੇ ਭੁਗਤਾਨ ਪ੍ਰਾਪਤ ਕਰੋ\n\nਪ੍ਰਤੀ ਰੁੱਖ ਸਾਲਾਨਾ ₹50-70 ਤੱਕ ਦੀ ਕਮਾਈ ਹੋ ਸਕਦੀ ਹੈ।` :
        `1. Choose suitable trees (Eucalyptus, Poplar)\n2. Calculate number of trees and land area\n3. Determine carbon absorption amount\n4. Contact verified buyers\n5. Sell carbon credits and receive payment\n\nEarn ₹50-70 per tree annually.`
    },
    {
      id: 3,
      question: language === 'hi' ? 'कौन से पेड़ सबसे अच्छे हैं?' : 
                language === 'pa'? 'ਕਿਹੜੇ ਰੁੱਖ ਸਭ ਤੋਂ ਚੰਗੇ ਹਨ?' : 'Which trees are best for carbon credits?',
      answer: language === 'hi' ? 
        `नीलगिरी (Eucalyptus):\n• तेज़ी से बढ़ता है\n• 22 किग्रा CO₂/वर्ष अवशोषण\n• कम पानी की आवश्यकता\n\nपॉप्लर (Poplar):\n• 18 किग्रा CO₂/वर्ष अवशोषण\n• मजबूत लकड़ी\n• बाज़ार में अच्छी मांग\n\nदोनों पेड़ पंजाब की जलवायु के लिए उपयुक्त हैं।` :
        language === 'pa' ? 
        `ਨੀਲਗਿਰੀ (Eucalyptus):\n• ਤੇਜ਼ੀ ਨਾਲ ਵਧਦਾ ਹੈ\n• 22 ਕਿਲੋ CO₂/ਸਾਲ ਸੋਖਣਾ\n• ਘੱਟ ਪਾਣੀ ਦੀ ਲੋੜ\n\nਪਾਪਲਰ (Poplar):\n• 18 ਕਿਲੋ CO₂/ਸਾਲ ਸੋਖਣਾ\n• ਮਜ਼ਬੂਤ ਲੱਕੜ\n• ਮਾਰਕੀਟ ਵਿੱਚ ਚੰਗੀ ਮੰਗ\n\nਦੋਵੇਂ ਰੁੱਖ ਪੰਜਾਬ ਦੇ ਮੌਸਮ ਲਈ ਢੁਕਵੇਂ ਹਨ।` :
        `Eucalyptus:\n• Fast growing\n• 22 kg CO₂/year absorption\n• Low water requirement\n\nPoplar:\n• 18 kg CO₂/year absorption\n• Strong timber\n• Good market demand\n\nBoth trees are suitable for Punjab's climate.`
    },
    {
      id: 4,
      question: language === 'hi' ? 'भुगतान कैसे मिलता है?' : 
                language === 'pa' ? 'ਭੁਗਤਾਨ ਕਿਵੇਂ ਮਿਲਦਾ ਹੈ?' : 'How do I receive payment?',
      answer: language === 'hi' ? 
        `भुगतान प्रक्रिया:\n\n1. पेड़ों का सत्यापन (6-12 महीने बाद)\n2. CO₂ अवशोषण की गणना\n3. कार्बन क्रेडिट्स का प्रमाणीकरण\n4. खरीदार के साथ समझौता\n5. बैंक खाते में सीधा भुगतान\n\nभुगतान आमतौर पर वार्षिक आधार पर होता है।\nकुछ खरीदार तिमाही भुगतान भी करते हैं।` :
        language === 'pa' ? `ਭੁਗਤਾਨ ਪ੍ਰਕਿਰਿਆ:\n\n1. ਰੁੱਖਾਂ ਦੀ ਪ੍ਰਮਾਣਿਕਤਾ (6-12 ਮਹੀਨੇ ਬਾਅਦ)\n2. CO₂ ਸੋਖਣ ਦੀ ਗਣਨਾ\n3. ਕਾਰਬਨ ਕ੍ਰੈਡਿਟਸ ਦਾ ਪ੍ਰਮਾਣੀਕਰਣ\n4. ਖਰੀਦਦਾਰ ਨਾਲ ਸਮਝੌਤਾ\n5. ਬੈਂਕ ਖਾਤੇ ਵਿੱਚ ਸਿੱਧਾ ਭੁਗਤਾਨ\n\nਭੁਗਤਾਨ ਆਮ ਤੌਰ 'ਤੇ ਸਾਲਾਨਾ ਆਧਾਰ 'ਤੇ ਹੁੰਦਾ ਹੈ।\nਕੁਝ ਖਰੀਦਦਾਰ ਤਿਮਾਹੀ ਭੁਗਤਾਨ ਵੀ ਕਰਦੇ ਹਨ।` :
        `Payment Process:\n\n1. Tree verification (after 6-12 months)\n2. CO₂ absorption calculation\n3. Carbon credit certification\n4. Agreement with buyer\n5. Direct payment to bank account\n\nPayments are usually made annually.\nSome buyers also offer quarterly payments.`
    },
    {
      id: 5,
      question: language === 'hi' ? 'कितनी जमीन चाहिए?' : 
                language === 'pa' ? 'ਕਿੰਨੀ ਜ਼ਮੀਨ ਚਾਹੀਦੀ ਹੈ?' : 'How much land is required?',
      answer: language === 'hi' ? 
        `न्यूनतम आवश्यकता:\n• 0.5 एकड़ (2000 वर्ग मीटर)\n• लगभग 200-300 पेड़\n\nअनुशंसित:\n• 1-2 एकड़ बेहतर रिटर्न के लिए\n• 400-600 पेड़ प्रति हेक्टेयर\n\nछोटे किसान भी शुरुआत कर सकते हैं।\nसामुदायिक वृक्षारोपण भी संभव है।` :
        language === 'pa' ? 
        `ਘੱਟੋ-ਘੱਟ ਲੋੜ:\n• 0.5 ਏਕੜ (2000 ਵਰਗ ਮੀਟਰ)\n• ਲਗਭਗ 200-300 ਰੁੱਖ\n\nਸਿਫਾਰਸ਼ੀ:\n• 1-2 ਏਕੜ ਬਿਹਤਰ ਰਿਟਰਨ ਲਈ\n• 400-600 ਰੁੱਖ ਪ੍ਰਤੀ ਹੈਕਟੇਅਰ\n\nਛੋਟੇ ਕਿਸਾਨ ਵੀ ਸ਼ੁਰੂਆਤ ਕਰ ਸਕਦੇ ਹਨ।\nਸਮੁਦਾਇਕ ਰੁੱਖ ਲਗਾਉਣਾ ਵੀ ਸੰਭਵ ਹੈ।` :
        `Minimum requirement:\n• 0.5 acres (2000 sq meters)\n• About 200-300 trees\n\nRecommended:\n• 1-2 acres for better returns\n• 400-600 trees per hectare\n\nSmall farmers can also start.\nCommunity plantation is also possible.`
    }
  ];

  const toggleFAQ = (faqId) => {
    setOpenFAQ(openFAQ === faqId ? null : faqId);
  };

  return (
    <div className="bg-card rounded-lg border border-border p-6 shadow-agricultural-sm">
      <div className="flex items-center mb-6">
        <Icon name="HelpCircle" size={20} className="mr-2 text-primary" />
        <div>
          <h3 className="text-lg font-heading font-semibold text-foreground">
            {getText('faqTitle')}
          </h3>
          <p className="text-sm text-muted-foreground mt-1">
            {getText('learnMore')}
          </p>
        </div>
      </div>
      <div className="space-y-4">
        {faqs?.map((faq) => (
          <div
            key={faq?.id}
            className="border border-border rounded-lg overflow-hidden"
          >
            <button
              onClick={() => toggleFAQ(faq?.id)}
              className="w-full px-4 py-4 text-left bg-muted/30 hover:bg-muted/50 transition-colors flex items-center justify-between"
            >
              <span className="font-medium text-foreground pr-4">
                {faq?.question}
              </span>
              <Icon
                name="ChevronDown"
                size={20}
                className={`text-muted-foreground transition-transform flex-shrink-0 ${
                  openFAQ === faq?.id ? 'rotate-180' : ''
                }`}
              />
            </button>
            
            {openFAQ === faq?.id && (
              <div className="px-4 py-4 bg-card">
                <div className="text-sm text-muted-foreground whitespace-pre-line leading-relaxed">
                  {faq?.answer}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
      {/* Additional Resources */}
      <div className="mt-6 p-4 bg-primary/5 rounded-lg border border-primary/20">
        <div className="flex items-start space-x-3">
          <Icon name="Info" size={20} className="text-primary flex-shrink-0 mt-0.5" />
          <div>
            <h4 className="font-medium text-foreground mb-2">
              {language === 'hi' ? 'अधिक जानकारी चाहिए?' : 
               language === 'pa'? 'ਹੋਰ ਜਾਣਕਾਰੀ ਚਾਹੀਦੀ ਹੈ?' : 'Need more information?'}
            </h4>
            <p className="text-sm text-muted-foreground mb-3">
              {language === 'hi' ? 'हमारे कृषि विशेषज्ञों से बात करें या सरकारी योजनाओं की जानकारी प्राप्त करें।' :
                language === 'pa'? 'ਸਾਡੇ ਖੇਤੀ ਮਾਹਿਰਾਂ ਨਾਲ ਗੱਲ ਕਰੋ ਜਾਂ ਸਰਕਾਰੀ ਯੋਜਨਾਵਾਂ ਦੀ ਜਾਣਕਾਰੀ ਪ੍ਰਾਪਤ ਕਰੋ।': 'Talk to our agricultural experts or get information about government schemes.'}
            </p>
            <div className="flex items-center space-x-4 text-sm">
              <a
                href="tel:+911800123456"
                className="flex items-center text-primary hover:text-primary/80"
              >
                <Icon name="Phone" size={14} className="mr-1" />
                1800-123-456
              </a>
              <a
                href="mailto:help@agrowplus.com"
                className="flex items-center text-primary hover:text-primary/80"
              >
                <Icon name="Mail" size={14} className="mr-1" />
                help@agrowplus.com
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EducationalFAQ;