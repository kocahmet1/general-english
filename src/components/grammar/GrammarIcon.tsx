import {
  Clock,
  Compass,
  Crown,
  GitBranch,
  GitCompareArrows,
  HelpCircle,
  History,
  Layers,
  Link2,
  MapPin,
  MessageSquareQuote,
  Repeat,
  Scale,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Tag,
  Workflow
} from 'lucide-react';
import { GrammarIconName } from '../../types/grammarLesson';

interface GrammarIconProps {
  name: GrammarIconName;
  size?: number;
  className?: string;
}

export function GrammarIcon({ name, size = 20, className }: GrammarIconProps) {
  switch (name) {
    case 'Clock':
      return <Clock size={size} className={className} />;
    case 'History':
      return <History size={size} className={className} />;
    case 'Compass':
      return <Compass size={size} className={className} />;
    case 'GitCompareArrows':
      return <GitCompareArrows size={size} className={className} />;
    case 'Tag':
      return <Tag size={size} className={className} />;
    case 'Scale':
      return <Scale size={size} className={className} />;
    case 'MapPin':
      return <MapPin size={size} className={className} />;
    case 'Workflow':
      return <Workflow size={size} className={className} />;
    case 'SlidersHorizontal':
      return <SlidersHorizontal size={size} className={className} />;
    case 'ShieldCheck':
      return <ShieldCheck size={size} className={className} />;
    case 'HelpCircle':
      return <HelpCircle size={size} className={className} />;
    case 'Layers':
      return <Layers size={size} className={className} />;
    case 'Sparkles':
      return <Sparkles size={size} className={className} />;
    case 'GitBranch':
      return <GitBranch size={size} className={className} />;
    case 'Repeat':
      return <Repeat size={size} className={className} />;
    case 'MessageSquareQuote':
      return <MessageSquareQuote size={size} className={className} />;
    case 'Link2':
      return <Link2 size={size} className={className} />;
    case 'Crown':
      return <Crown size={size} className={className} />;
  }
}
