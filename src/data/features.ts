import {
  ScanEye,
  TestTubes,
  CloudSun,
  MessageCircle,
  SlidersHorizontal,
  Bell,
} from 'lucide-react'

export const features = [
  {
    n: '01',
    title: 'AI Crop Disease Detection',
    desc: 'Farmers can upload wheat crop images to identify possible diseases and receive relevant guidance.',
    icon: ScanEye,
  },
  {
    n: '02',
    title: 'Smart Soil Analysis',
    desc: 'Upload laboratory soil reports and understand pH, Electrical Conductivity, Organic Matter, Nitrogen, Phosphorus and Potassium.',
    icon: TestTubes,
  },
  {
    n: '03',
    title: 'Weather Intelligence',
    desc: 'Use weather information and forecasts to support irrigation planning, rainfall awareness and wheat growth-stage advisories.',
    icon: CloudSun,
  },
  {
    n: '04',
    title: 'AI Farming Assistant',
    desc: 'An AI-powered agricultural assistant that lets farmers ask farming questions and receive guidance in Urdu and English.',
    icon: MessageCircle,
  },
  {
    n: '05',
    title: 'Personalized Recommendations',
    desc: 'Combine field, soil, weather and wheat growth-stage information to provide relevant farming recommendations.',
    icon: SlidersHorizontal,
  },
  {
    n: '06',
    title: 'Timely Alerts',
    desc: 'In-app notifications, SMS alerts, weather warnings, wheat growth-stage reminders and pest scouting reminders.',
    icon: Bell,
  },
]