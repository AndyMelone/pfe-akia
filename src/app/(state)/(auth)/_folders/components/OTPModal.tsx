import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import { ArrowLeft, Check, OctagonAlert } from "lucide-react";
import React, { useEffect, useState } from "react";

interface OTPModalProps {
  isOpen: boolean;
  onClose: () => void;
  onBack: () => void;
  onVerify: (otp: string) => void;
  phone: string;
}

const OTPModal: React.FC<OTPModalProps> = ({
  isOpen,
  onClose,
  onBack,
  onVerify,
  phone,
}) => {
  const [otp, setOtp] = useState("");
  const [error, setError] = useState("");
  const [timer, setTimer] = useState(60);
  const [canResend, setCanResend] = useState(false);

  useEffect(() => {
    if (timer > 0) {
      const interval = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
      return () => clearInterval(interval);
    } else {
      setCanResend(true);
    }
  }, [timer]);

  const handleVerify = () => {
    if (!/^\d{6}$/.test(otp)) {
      setError("Le code doit contenir exactement 6 chiffres.");
      return;
    }

    setError("");
    onVerify(otp);
  };

  const handleResend = () => {
    setTimer(60);
    setCanResend(false);
    setOtp("");
    setError("");
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <Button
            variant="ghost"
            size="icon"
            className="absolute left-4 top-4"
            onClick={onBack}
          >
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <DialogTitle className="text-center text-2xl font-serif">
            Vérification
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          <div className="text-center">
            <p className="text-muted-foreground mb-2">
              Code envoyé via WhatsApp au
            </p>
            <p className="font-medium">{phone}</p>
          </div>

          <div className="flex justify-center">
            <InputOTP
              maxLength={6}
              value={otp}
              onChange={(val) => {
                setOtp(val);
                if (error) setError("");
              }}
            >
              <InputOTPGroup>
                <InputOTPSlot index={0} />
                <InputOTPSlot index={1} />
                <InputOTPSlot index={2} />
                <InputOTPSlot index={3} />
                <InputOTPSlot index={4} />
                <InputOTPSlot index={5} />
              </InputOTPGroup>
            </InputOTP>
          </div>

          {error && (
            <Card className="mt-4  i gap-3 p-2 rounded-lg border border-red-300 bg-red-50">
              <div className="flex tems-centre justify-start gap-3 ">
                <OctagonAlert className="h-4 w-4 text-red-600" />
                <div className="text-sm text-red-700">{error}</div>
              </div>
            </Card>
          )}

          <div className="text-center">
            {canResend ? (
              <Button variant="link" onClick={handleResend}>
                Renvoyer le code
              </Button>
            ) : (
              <p className="text-sm text-muted-foreground">
                Renvoyer dans {timer}s
              </p>
            )}
          </div>

          <Button
            onClick={handleVerify}
            className="w-full"
            size="lg"
            disabled={otp.length !== 6}
          >
            Vérifier
            <Check className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default OTPModal;
