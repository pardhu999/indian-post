import { ConversationalModelingStudio } from './ConversationalModelingStudio';

interface ModelingStudioWorkspaceProps {
  selectedTables?: string[];
  onBack?: () => void;
  onProceedToAnalytics?: () => void;
}

export function ModelingStudioWorkspace({ 
  selectedTables = ['revenue_transactions', 'customer_profiles'],
  onBack,
  onProceedToAnalytics
}: ModelingStudioWorkspaceProps) {
  return (
    <ConversationalModelingStudio 
      selectedTables={selectedTables}
      onBack={onBack}
      onProceedToAnalytics={onProceedToAnalytics}
    />
  );
}