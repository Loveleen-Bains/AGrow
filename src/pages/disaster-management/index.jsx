import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/ui/Header';
import BottomNavigation from '../../components/ui/BottomNavigation';
import WeatherAlert from './components/WeatherAlert';
import EmergencyContact from './components/EmergencyContact';
import ReliefScheme from './components/ReliefScheme';
import CropProtectionGuide from './components/CropProtectionGuide';
import ResourceLocation from './components/ResourceLocation';
import DocumentUpload from './components/DocumentUpload';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';

const DisasterManagement = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('alerts');
  const [currentLanguage, setCurrentLanguage] = useState('en');
  const [dismissedAlerts, setDismissedAlerts] = useState([]);

  useEffect(() => {
    const savedLanguage = localStorage.getItem('agrow-language') || 'en';
    setCurrentLanguage(savedLanguage);

    const handleLanguageChange = (event) => {
      setCurrentLanguage(event?.detail);
    };

    window.addEventListener('languageChange', handleLanguageChange);
    return () => window.removeEventListener('languageChange', handleLanguageChange);
  }, []);

  // Mock data for weather alerts
  const weatherAlerts = [
    {
      id: 1,
      type: 'flood',
      severity: 'extreme',
      title: 'Flash Flood Warning',
      description: 'Heavy rainfall expected in the next 24 hours. River levels rising rapidly. Immediate evacuation recommended for low-lying areas.',
      district: 'Ludhiana',
      validUntil: '31 Dec 2025, 6:00 PM',
      issuedAt: '30 Dec 2025, 10:00 AM',
      affectedAreas: 15
    },
    {
      id: 2,
      type: 'hailstorm',
      severity: 'severe',
      title: 'Hailstorm Alert',
      description: 'Large hailstones expected this evening. Protect crops and livestock. Move vehicles to covered areas.',
      district: 'Amritsar',
      validUntil: '30 Dec 2025, 11:59 PM',
      issuedAt: '30 Dec 2025, 2:00 PM',
      affectedAreas: 8
    }
  ]?.filter(alert => !dismissedAlerts?.includes(alert?.id));

  // Mock data for emergency contacts
  const emergencyContacts = [
    {
      id: 1,
      type: 'helpline',
      name: 'Punjab Disaster Helpline',
      designation: '24/7 Emergency Response',
      phone: '1077',
      whatsapp: '919876543210',
      email: 'disaster@punjab.gov.in',
      location: 'Chandigarh',
      availability: '24/7'
    },
    {
      id: 2,
      type: 'agricultural_officer',
      name: 'Dr. Rajesh Kumar',
      designation: 'District Agricultural Officer',
      phone: '+91-98765-43211',
      whatsapp: '919876543211',
      email: 'dao.ludhiana@punjab.gov.in',
      location: 'Ludhiana District Office',
      availability: '9:00 AM - 6:00 PM'
    },
    {
      id: 3,
      type: 'disaster_response',
      name: 'Punjab Disaster Response Team',
      designation: 'Emergency Response Unit',
      phone: '+91-98765-43212',
      email: 'response@punjab.gov.in',
      location: 'Mobile Unit',
      availability: '24/7 during alerts'
    },
    {
      id: 4,
      type: 'veterinary',
      name: 'Dr. Priya Singh',
      designation: 'Veterinary Officer',
      phone: '+91-98765-43213',
      whatsapp: '919876543213',
      email: 'vet.ludhiana@punjab.gov.in',
      location: 'Veterinary Hospital, Ludhiana',
      availability: '8:00 AM - 8:00 PM'
    }
  ];

  // Mock data for relief schemes
  const reliefSchemes = [
    {
      id: 1,
      name: 'Pradhan Mantri Fasal Bima Yojana',
      department: 'Ministry of Agriculture',
      category: 'crop_insurance',
      status: 'active',
      maxAmount: 200000,
      deadline: '15 Jan 2025',
      beneficiaries: 15000,
      description: 'Comprehensive crop insurance scheme providing financial support to farmers in case of crop loss due to natural calamities, pests & diseases.',
      eligibility: [
        'All farmers growing notified crops in notified areas',
        'Farmers with valid land records',
        'Premium payment within specified time',
        'Crop cutting experiments participation'
      ],
      documents: [
        'Aadhar Card',
        'Land ownership documents',
        'Bank account details',
        'Crop sowing certificate',
        'Premium payment receipt'
      ],
      process: [
        'Visit nearest Common Service Center (CSC)',
        'Fill application form with required details',
        'Submit documents and pay premium',
        'Receive policy document and SMS confirmation',
        'Report crop loss within 72 hours if occurs'
      ],
      helplineUrl: 'tel:18001801551'
    },
    {
      id: 2,
      name: 'Chief Minister Relief Fund',
      department: 'Punjab Government',
      category: 'financial_aid',
      status: 'active',
      maxAmount: 50000,
      deadline: '31 Jan 2025',
      beneficiaries: 5000,
      description: 'Immediate financial assistance for farmers affected by natural disasters including floods, droughts, and severe weather conditions.',
      eligibility: [
        'Farmers with crop damage above 33%',
        'Valid disaster assessment report',
        'Punjab state resident',
        'Annual income below ₹2 lakh'
      ],
      documents: [
        'Disaster damage assessment report',
        'Income certificate',
        'Bank passbook',
        'Crop damage photographs',
        'Village revenue officer certificate'
      ],
      process: [
        'Get damage assessment from revenue officer',
        'Submit application at tehsil office',
        'Upload documents online',
        'Wait for verification process',
        'Receive funds via direct bank transfer'
      ],
      helplineUrl: 'tel:18001802222'
    }
  ];

  // Mock data for crop protection guides
  const cropProtectionGuides = [
    {
      id: 1,
      disasterType: 'Flood',
      applicableCrops: ['rice', 'wheat', 'sugarcane'],
      lastUpdated: '25 Dec 2025',
      phases: {
        pre: {
          title: 'Pre-Flood Preparation',
          description: 'Essential steps to protect crops before flood waters arrive.',
          actions: [
            {
              task: 'Create drainage channels around fields',
              note: 'Helps redirect excess water away from crops',
              priority: 'high'
            },
            {
              task: 'Harvest mature crops immediately',
              note: 'Save what can be saved before flooding',
              priority: 'high'
            },
            {
              task: 'Move farm equipment to higher ground',
              note: 'Prevent equipment damage and loss',
              priority: 'medium'
            },
            {
              task: 'Stock emergency supplies (seeds, fertilizers)',
              note: 'For quick replanting after flood recedes',
              priority: 'medium'
            }
          ],
          tips: [
            'Monitor weather forecasts regularly',
            'Keep emergency contact numbers handy',
            'Coordinate with neighboring farmers for collective action'
          ]
        },
        during: {
          title: 'During Flood Event',
          description: 'Safety measures and damage control during active flooding.',
          actions: [
            {
              task: 'Ensure personal and family safety first',
              note: 'Human life is more important than crops',
              priority: 'high'
            },
            {
              task: 'Document crop damage with photos',
              note: 'Required for insurance and relief claims',
              priority: 'high'
            },
            {
              task: 'Avoid entering flooded fields',
              note: 'Risk of drowning and electric shock',
              priority: 'high'
            },
            {
              task: 'Monitor livestock and move to safe areas',
              note: 'Prevent animal casualties',
              priority: 'medium'
            }
          ],
          tips: [
            'Stay informed through official channels',
            'Help neighbors and community members',
            'Keep important documents in waterproof containers'
          ]
        },
        post: {
          title: 'Post-Flood Recovery',
          description: 'Steps for crop recovery and field rehabilitation after flood waters recede.',
          actions: [
            {
              task: 'Wait for complete water drainage',
              note: 'Avoid working in waterlogged conditions',
              priority: 'high'
            },
            {
              task: 'Assess and document total crop damage',
              note: 'For accurate insurance claims',
              priority: 'high'
            },
            {
              task: 'Clean and disinfect farm equipment',
              note: 'Prevent rust and contamination',
              priority: 'medium'
            },
            {
              task: 'Test soil quality and pH levels',
              note: 'Determine soil treatment requirements',
              priority: 'medium'
            },
            {
              task: 'Apply soil amendments if needed',
              note: 'Restore soil fertility',
              priority: 'low'
            },
            {
              task: 'Plan replanting with flood-resistant varieties',
              note: 'Better preparedness for future floods',
              priority: 'low'
            }
          ],
          tips: [
            'Apply for relief schemes immediately',
            'Consider crop diversification',
            'Invest in better drainage systems'
          ]
        }
      }
    }
  ];

  // Mock data for resource locations
  const resourceLocations = [
    {
      id: 1,
      type: 'relief_center',
      name: 'District Relief Center',
      address: 'Civil Hospital Complex, Ludhiana',
      status: 'open',
      distance: 2.5,
      phone: '+91-98765-43214',
      contactPerson: 'Mr. Suresh Kumar',
      operatingHours: '24/7 during emergencies',
      services: ['Food Distribution', 'Medical Aid', 'Temporary Shelter', 'Blankets'],
      capacity: { current: 150, total: 300 },
      coordinates: { lat: 30.9010, lng: 75.8573 },
      lastUpdated: '30 Dec 2025, 1:00 PM'
    },
    {
      id: 2,
      type: 'veterinary',
      name: 'Emergency Veterinary Services',
      address: 'Veterinary Hospital, Model Town',
      status: 'open',
      distance: 3.2,
      phone: '+91-98765-43215',
      contactPerson: 'Dr. Amit Sharma',
      operatingHours: '8:00 AM - 10:00 PM',
      services: ['Animal Treatment', 'Vaccination', 'Emergency Surgery', 'Feed Supply'],
      coordinates: { lat: 30.9100, lng: 75.8500 },
      lastUpdated: '30 Dec 2025, 12:30 PM'
    },
    {
      id: 3,
      type: 'supply_point',
      name: 'Emergency Supply Distribution',
      address: 'Government Warehouse, Industrial Area',
      status: 'busy',
      distance: 4.1,
      phone: '+91-98765-43216',
      contactPerson: 'Mrs. Ranjit Kaur',
      operatingHours: '9:00 AM - 6:00 PM',
      services: ['Seeds', 'Fertilizers', 'Tools', 'Emergency Rations'],
      capacity: { current: 80, total: 100 },
      coordinates: { lat: 30.8800, lng: 75.8400 },
      lastUpdated: '30 Dec 2025, 11:00 AM'
    }
  ];

  const tabs = [
    { id: 'alerts', label: 'Alerts', icon: 'AlertTriangle', count: weatherAlerts?.length },
    { id: 'contacts', label: 'Emergency', icon: 'Phone', count: null },
    { id: 'relief', label: 'Relief', icon: 'Heart', count: reliefSchemes?.length },
    { id: 'guides', label: 'Guides', icon: 'BookOpen', count: null },
    { id: 'resources', label: 'Resources', icon: 'MapPin', count: resourceLocations?.length },
    { id: 'documents', label: 'Documents', icon: 'Upload', count: null }
  ];

  const handleAlertDismiss = (alertId) => {
    setDismissedAlerts(prev => [...prev, alertId]);
  };

  const handleAlertDetails = (alert) => {
    // Mock alert details view
    console.log('Viewing alert details:', alert);
  };

  const handleCall = (phoneNumber) => {
    window.open(`tel:${phoneNumber}`, '_self');
  };

  const handleNavigate = (coordinates) => {
    const url = `https://www.google.com/maps/dir/?api=1&destination=${coordinates?.lat},${coordinates?.lng}`;
    window.open(url, '_blank');
  };

  const handleApplyScheme = (scheme) => {
    // Mock scheme application
    console.log('Applying for scheme:', scheme);
    alert(`Redirecting to ${scheme?.name} application portal...`);
  };

  const handleDocumentUpload = (files) => {
    console.log('Documents uploaded:', files);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-20 pb-20 px-4">
        <div className="max-w-4xl mx-auto">
          {/* Page Header */}
          <div className="mb-6">
            <div className="flex items-center space-x-3 mb-2">
              <div className="p-2 bg-red-100 rounded-lg">
                <Icon name="Shield" size={24} className="text-red-600" />
              </div>
              <div>
                <h1 className="text-2xl font-heading font-bold text-foreground">
                  Disaster Management
                </h1>
                <p className="text-sm text-muted-foreground">
                  Emergency alerts, relief schemes, and crop protection
                </p>
              </div>
            </div>
            
            {weatherAlerts?.length > 0 && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-3">
                <div className="flex items-center space-x-2">
                  <Icon name="AlertTriangle" size={16} className="text-red-600" />
                  <span className="text-sm font-medium text-red-800">
                    {weatherAlerts?.length} active weather alert{weatherAlerts?.length > 1 ? 's' : ''} in your area
                  </span>
                </div>
              </div>
            )}
          </div>

          {/* Tab Navigation */}
          <div className="bg-card border border-border rounded-lg mb-6 overflow-hidden">
            <div className="flex overflow-x-auto scrollbar-hide">
              {tabs?.map((tab) => (
                <button
                  key={tab?.id}
                  onClick={() => setActiveTab(tab?.id)}
                  className={`flex items-center space-x-2 px-4 py-3 text-sm font-medium whitespace-nowrap transition-all duration-200 border-b-2 ${
                    activeTab === tab?.id
                      ? 'text-primary border-primary bg-primary/5' :'text-muted-foreground border-transparent hover:text-foreground hover:bg-muted/50'
                  }`}
                >
                  <Icon name={tab?.icon} size={16} />
                  <span>{tab?.label}</span>
                  {tab?.count && (
                    <span className="px-2 py-1 bg-accent text-accent-foreground text-xs rounded-full">
                      {tab?.count}
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Tab Content */}
          <div className="space-y-6">
            {activeTab === 'alerts' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-heading font-semibold text-foreground">
                    Weather Alerts
                  </h2>
                  <Button
                    variant="outline"
                    size="sm"
                    iconName="RefreshCw"
                    iconSize={14}
                  >
                    Refresh
                  </Button>
                </div>
                
                {weatherAlerts?.length > 0 ? (
                  weatherAlerts?.map((alert) => (
                    <WeatherAlert
                      key={alert?.id}
                      alert={alert}
                      onViewDetails={handleAlertDetails}
                      onDismiss={handleAlertDismiss}
                    />
                  ))
                ) : (
                  <div className="text-center py-12">
                    <div className="p-4 bg-green-100 rounded-full w-16 h-16 mx-auto mb-4">
                      <Icon name="CheckCircle" size={32} className="text-green-600" />
                    </div>
                    <h3 className="text-lg font-heading font-medium text-foreground mb-2">
                      No Active Alerts
                    </h3>
                    <p className="text-muted-foreground">
                      Your area is currently safe from weather-related disasters
                    </p>
                  </div>
                )}
              </div>
            )}

            {activeTab === 'contacts' && (
              <div className="space-y-4">
                <h2 className="text-lg font-heading font-semibold text-foreground">
                  Emergency Contacts
                </h2>
                <div className="grid gap-4">
                  {emergencyContacts?.map((contact) => (
                    <EmergencyContact
                      key={contact?.id}
                      contact={contact}
                      onCall={handleCall}
                    />
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'relief' && (
              <div className="space-y-4">
                <h2 className="text-lg font-heading font-semibold text-foreground">
                  Government Relief Schemes
                </h2>
                <div className="space-y-4">
                  {reliefSchemes?.map((scheme) => (
                    <ReliefScheme
                      key={scheme?.id}
                      scheme={scheme}
                      onApply={handleApplyScheme}
                    />
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'guides' && (
              <div className="space-y-4">
                <h2 className="text-lg font-heading font-semibold text-foreground">
                  Crop Protection Guides
                </h2>
                <div className="space-y-4">
                  {cropProtectionGuides?.map((guide) => (
                    <CropProtectionGuide
                      key={guide?.id}
                      guide={guide}
                      userCrops={['rice', 'wheat']}
                    />
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'resources' && (
              <div className="space-y-4">
                <h2 className="text-lg font-heading font-semibold text-foreground">
                  Emergency Resources
                </h2>
                <div className="space-y-4">
                  {resourceLocations?.map((resource) => (
                    <ResourceLocation
                      key={resource?.id}
                      resource={resource}
                      onNavigate={handleNavigate}
                      onCall={handleCall}
                    />
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'documents' && (
              <div className="space-y-4">
                <h2 className="text-lg font-heading font-semibold text-foreground">
                  Relief Application Documents
                </h2>
                <DocumentUpload
                  applicationId="relief-app-001"
                  onUploadComplete={handleDocumentUpload}
                />
              </div>
            )}
          </div>
        </div>
      </main>
      <BottomNavigation />
    </div>
  );
};

export default DisasterManagement;
