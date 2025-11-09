import React from 'react';
import { motion } from 'framer-motion';
import { Brain, Eye, Users, BarChart3, Shield, Zap, Camera, Clock, Target, Cpu, CheckCircle } from 'lucide-react';

const FeaturesPage: React.FC = () => {
  const aiCapabilities = [
    {
      icon: Brain,
      title: 'Advanced Face Recognition',
      description: 'State-of-the-art deep learning algorithms with 99.9% accuracy rate',
      features: ['Real-time processing', 'Multi-angle detection', 'Low-light optimization', 'Edge computing support']
    },
    {
      icon: Shield,
      title: 'Human Liveness Detection',
      description: 'Anti-spoofing technology that prevents photo and video attacks',
      features: ['3D depth analysis', 'Micro-expression detection', 'Blink pattern analysis', 'Motion verification']
    },
    {
      icon: Users,
      title: 'Crowd Analytics',
      description: 'Intelligent crowd monitoring and density analysis for safety',
      features: ['Real-time counting', 'Density mapping', 'Flow analysis', 'Safety alerts']
    },
    {
      icon: BarChart3,
      title: 'Predictive Analytics',
      description: 'AI-driven insights for attendance patterns and behavior prediction',
      features: ['Trend analysis', 'Anomaly detection', 'Forecasting models', 'Custom reports']
    }
  ];

  const biometricFeatures = [
    {
      icon: Eye,
      title: 'Multi-Modal Biometrics',
      description: 'Combine face, iris, and behavioral biometrics for enhanced security'
    },
    {
      icon: Zap,
      title: 'Lightning Fast Processing',
      description: 'Sub-second recognition with optimized AI models and edge computing'
    },
    {
      icon: Camera,
      title: 'Smart Camera Integration',
      description: 'Works with any camera system - from smartphones to enterprise CCTV'
    },
    {
      icon: Clock,
      title: '24/7 Monitoring',
      description: 'Continuous operation with automatic failover and redundancy'
    },
    {
      icon: Target,
      title: 'Precision Tracking',
      description: 'Track individual movements and interactions with millimeter accuracy'
    },
    {
      icon: Cpu,
      title: 'Edge AI Processing',
      description: 'On-device processing for privacy and reduced latency'
    }
  ];

  const useCases = [
    {
      title: 'Educational Institutions',
      description: 'Streamline student attendance, monitor campus safety, and enhance learning analytics',
      image: 'https://images.pexels.com/photos/1595391/pexels-photo-1595391.jpeg?auto=compress&cs=tinysrgb&w=500'
    },
    {
      title: 'Corporate Offices',
      description: 'Automate employee check-ins, secure access control, and workforce analytics',
      image: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=500'
    },
    {
      title: 'Healthcare Facilities',
      description: 'Patient identification, staff tracking, and compliance monitoring',
      image: 'https://images.pexels.com/photos/263402/pexels-photo-263402.jpeg?auto=compress&cs=tinysrgb&w=500'
    }
  ];

  return (
    <div className="pt-16 min-h-screen bg-white dark:bg-gray-900">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-800 dark:to-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 dark:text-white mb-6">
              AI-Powered{' '}
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Features
              </span>
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Discover the cutting-edge AI capabilities that make VisionNex the most advanced 
              attendance and analytics platform in the market.
            </p>
          </motion.div>
        </div>
      </section>

      {/* AI Capabilities */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-6">
              Core AI Capabilities
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Powered by state-of-the-art machine learning and computer vision technologies
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {aiCapabilities.map((capability, index) => (
              <motion.div
                key={capability.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all"
              >
                <div className="flex items-center space-x-4 mb-6">
                  <div className="p-4 bg-blue-100 dark:bg-blue-900/20 rounded-xl">
                    <capability.icon className="h-8 w-8 text-blue-600 dark:text-blue-400" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                      {capability.title}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300">
                      {capability.description}
                    </p>
                  </div>
                </div>

                <div className="space-y-3">
                  {capability.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center space-x-3">
                      <CheckCircle className="h-5 w-5 text-green-500" />
                      <span className="text-gray-700 dark:text-gray-300">{feature}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Biometric Features */}
      <section className="py-20 bg-gray-50 dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-6">
              Advanced Biometric Features
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Next-generation biometric technology for unparalleled security and accuracy
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {biometricFeatures.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white dark:bg-gray-700 p-6 rounded-xl shadow-sm hover:shadow-md transition-all"
              >
                <div className="p-3 bg-purple-100 dark:bg-purple-900/20 rounded-lg w-fit mb-4">
                  <feature.icon className="h-6 w-6 text-purple-600 dark:text-purple-400" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Use Cases */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-6">
              Real-World Applications
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              See how VisionNex transforms operations across different industries
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {useCases.map((useCase, index) => (
              <motion.div
                key={useCase.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all"
              >
                <img
                  src={useCase.image}
                  alt={useCase.title}
                  className="w-full h-48 object-cover"
                />
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                    {useCase.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300">
                    {useCase.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Technology Stack */}
      <section className="py-20 bg-gray-50 dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-6">
              Powered by Cutting-Edge Technology
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Built on enterprise-grade infrastructure with the latest AI and machine learning frameworks
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8">
            {[
              'TensorFlow', 'PyTorch', 'OpenCV', 'React', 'Node.js', 'MongoDB'
            ].map((tech, index) => (
              <motion.div
                key={tech}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white dark:bg-gray-700 p-6 rounded-xl shadow-sm text-center hover:shadow-md transition-all"
              >
                <div className="text-lg font-semibold text-gray-900 dark:text-white">
                  {tech}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default FeaturesPage;