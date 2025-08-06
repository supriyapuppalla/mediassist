import { useState, useEffect } from "react";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Volume2 } from "lucide-react";
import { useVoice } from "@/hooks/use-voice";

interface VoiceReminderModalProps {
  isOpen?: boolean;
  onClose?: () => void;
  message?: string;
  onTaken?: () => void;
  onSnooze?: () => void;
}

export default function VoiceReminderModal({
  isOpen = false,
  onClose = () => {},
  message = "Please take your medicine now.",
  onTaken = () => {},
  onSnooze = () => {},
}: VoiceReminderModalProps) {
  const [showModal, setShowModal] = useState(isOpen);
  const { speak, isPlaying } = useVoice();

  useEffect(() => {
    setShowModal(isOpen);
    if (isOpen && message) {
      speak(message);
    }
  }, [isOpen, message, speak]);

  const handleTaken = () => {
    setShowModal(false);
    onTaken();
    onClose();
  };

  const handleSnooze = () => {
    setShowModal(false);
    onSnooze();
    onClose();
    
    // Set 5-minute snooze timer
    setTimeout(() => {
      setShowModal(true);
      speak("Did you take your medicine?");
    }, 300000); // 5 minutes
  };

  return (
    <Dialog open={showModal} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-md w-full mx-4 p-8 text-center">
        <div className={`bg-green-500 p-4 rounded-full inline-block mb-4 ${isPlaying ? 'animate-pulse' : ''}`}>
          <Volume2 className="h-12 w-12 text-white" />
        </div>
        
        <h3 className="elderly-text-2xl font-bold text-gray-900 mb-4">Medicine Reminder</h3>
        
        <p className="elderly-text-xl text-gray-700 mb-6" data-testid="text-voice-message">
          "{message}"
        </p>
        
        <div className="flex space-x-4">
          <Button
            onClick={handleTaken}
            className="flex-1 bg-green-500 hover:bg-green-600 text-white py-4 px-6 rounded-xl elderly-text-xl font-semibold"
            data-testid="button-taken"
          >
            ✓ Taken
          </Button>
          <Button
            onClick={handleSnooze}
            variant="secondary"
            className="flex-1 bg-gray-300 hover:bg-gray-400 text-gray-900 py-4 px-6 rounded-xl elderly-text-xl font-semibold"
            data-testid="button-snooze"
          >
            Snooze 5min
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
