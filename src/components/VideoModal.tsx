import { X } from 'lucide-react';
import { Dialog, DialogContent, DialogClose } from '@/components/ui/dialog';

interface VideoModalProps {
  isOpen: boolean;
  onClose: () => void;
  videoUrl: string;
  title: string;
}

const VideoModal = ({ isOpen, onClose, videoUrl, title }: VideoModalProps) => {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl w-full p-0 bg-black border-none overflow-hidden">
        <div className="relative">
          {/* Close button */}
          <DialogClose className="absolute top-4 right-4 z-50 w-10 h-10 bg-black/70 hover:bg-black rounded-full flex items-center justify-center text-white transition-colors">
            <X className="w-5 h-5" />
          </DialogClose>
          
          {/* Video title */}
          <div className="absolute top-4 left-4 z-40">
            <h3 className="font-playfair text-white text-lg font-bold drop-shadow-lg">
              {title}
            </h3>
          </div>
          
          {/* Video player */}
          <video
            src={videoUrl}
            controls
            autoPlay
            className="w-full aspect-video"
          >
            Your browser does not support the video tag.
          </video>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default VideoModal;
