import React, { useState, useRef, useEffect } from 'react';
import Modal from './ui/Modal';
import Button from './ui/Button';
import { CameraIcon } from './ui/Icons';

interface FaceEnrollmentModalProps {
    isOpen: boolean;
    onClose: () => void;
    onEnroll: (imageData: string) => void;
}

const FaceEnrollmentModal: React.FC<FaceEnrollmentModalProps> = ({ isOpen, onClose, onEnroll }) => {
    const videoRef = useRef<HTMLVideoElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [hasCameraAccess, setHasCameraAccess] = useState<boolean | null>(null);
    const [capturedImage, setCapturedImage] = useState<string | null>(null);
    const [error, setError] = useState('');
    
    useEffect(() => {
        let stream: MediaStream | null = null;
        
        const startCamera = async () => {
            if (!isOpen) return;
            
            setCapturedImage(null);
            setError('');

            try {
                if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
                    stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user' } });
                    setHasCameraAccess(true);
                    if (videoRef.current) {
                        videoRef.current.srcObject = stream;
                    }
                } else {
                    setError('Camera access is not supported by this browser.');
                    setHasCameraAccess(false);
                }
            } catch (err) {
                console.error("Camera access denied:", err);
                setError('Camera permission denied. Please enable it in your browser settings.');
                setHasCameraAccess(false);
            }
        };

        startCamera();

        return () => {
            if (stream) {
                stream.getTracks().forEach(track => track.stop());
            }
        };
    }, [isOpen]);
    
    const handleCapture = () => {
        if (videoRef.current && canvasRef.current) {
            const video = videoRef.current;
            const canvas = canvasRef.current;
            canvas.width = video.videoWidth;
            canvas.height = video.videoHeight;
            const context = canvas.getContext('2d');
            if (context) {
                // Flip the image horizontally to match the user's view
                context.translate(canvas.width, 0);
                context.scale(-1, 1);
                context.drawImage(video, 0, 0, canvas.width, canvas.height);
                const imageData = canvas.toDataURL('image/jpeg');
                setCapturedImage(imageData);
            }
        }
    };

    const handleSave = () => {
        if (capturedImage) {
            onEnroll(capturedImage);
        }
    };
    
    const renderContent = () => {
        if (hasCameraAccess === null) {
            return <p className="text-center">Requesting camera access...</p>;
        }
        if (hasCameraAccess === false) {
            return <p className="text-center text-danger">{error}</p>;
        }
        
        return (
            <div className="flex flex-col items-center">
                <div className="relative w-64 h-64 mb-4 rounded-full overflow-hidden border-4 border-primary shadow-lg bg-gray-200 dark:bg-gray-800">
                    <video 
                        ref={videoRef} 
                        autoPlay 
                        playsInline 
                        muted 
                        className={`w-full h-full object-cover scale-x-[-1] transition-opacity duration-300 ${capturedImage ? 'opacity-0' : 'opacity-100'}`}
                    ></video>
                    {capturedImage && (
                        <img src={capturedImage} alt="Captured face" className="absolute inset-0 w-full h-full object-cover transition-opacity duration-300 opacity-100" />
                    )}
                </div>
                <canvas ref={canvasRef} className="hidden"></canvas>
                <p className="text-sm text-center text-gray-500 dark:text-gray-400 mb-4">
                    {capturedImage ? 'Looking good! Save this image or try again.' : 'Position your face inside the circle and hold still.'}
                </p>
                <div className="flex justify-center space-x-2">
                    {capturedImage ? (
                        <>
                            <Button variant="ghost" onClick={() => setCapturedImage(null)}>Retake</Button>
                            <Button onClick={handleSave}>Save Face</Button>
                        </>
                    ) : (
                        <Button onClick={handleCapture}><CameraIcon /> Capture</Button>
                    )}
                </div>
            </div>
        );
    }

    return (
        <Modal isOpen={isOpen} onClose={onClose} title="Enroll Your Face">
            {renderContent()}
        </Modal>
    );
};

export default FaceEnrollmentModal;