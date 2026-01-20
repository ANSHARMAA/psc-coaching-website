import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { motion } from "framer-motion";
import { useState } from "react";

const WHATSAPP_NUMBER = "919987100770";

/* 🔥 Animation variants based on source */
const dialogVariants = {
  hero: {
    initial: { scale: 0.8, opacity: 0 },
    animate: { scale: 1, opacity: 1 },
  },
  navbar: {
    initial: { x: 120, y: -80, scale: 0.6, opacity: 0 },
    animate: { x: 0, y: 0, scale: 1, opacity: 1 },
  },
};

const EnrollFormDialog = ({
  open,
  setOpen,
  source = "hero",
}: {
  open: boolean;
  setOpen: (v: boolean) => void;
  source?: "hero" | "navbar";
}) => {
  const [name, setName] = useState("");
  const [school, setSchool] = useState("");
  const [phone, setPhone] = useState("");
  const [standard, setStandard] = useState("");
  const [course, setCourse] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: any) => {
    e.preventDefault();

    const message = `
📌 *New Admission Enquiry*

👤 Student Name: ${name}
🏫 School / College: ${school}
📞 Phone Number: ${phone}
🎓 Class: ${standard}
📚 Course: ${course}
`;

    const whatsappURL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      message
    )}`;

    window.open(whatsappURL, "_blank");

    setSubmitted(true);

    setTimeout(() => {
      setOpen(false);
      setSubmitted(false);
      document.getElementById("home")?.scrollIntoView({ behavior: "smooth" });
    }, 1200);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="max-w-lg p-0 overflow-hidden">
        <motion.div
          initial={dialogVariants[source].initial}
          animate={dialogVariants[source].animate}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="p-8"
        >
          {!submitted ? (
            <>
              <DialogHeader>
                <DialogTitle className="text-2xl font-bold text-center">
                  Admission Enquiry
                </DialogTitle>
              </DialogHeader>

              <form onSubmit={handleSubmit} className="space-y-4 mt-6">
                <Input
                  placeholder="Student Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />

                <Input
                  placeholder="Name of School / College"
                  value={school}
                  onChange={(e) => setSchool(e.target.value)}
                  required
                />

                <Input
                  placeholder="Phone Number"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  required
                />

                <Select onValueChange={setStandard} required>
                  <SelectTrigger>
                    <SelectValue placeholder="School Standard" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="8th">8th</SelectItem>
                    <SelectItem value="9th">9th</SelectItem>
                    <SelectItem value="10th">10th</SelectItem>
                    <SelectItem value="11th">11th</SelectItem>
                    <SelectItem value="12th">12th</SelectItem>
                  </SelectContent>
                </Select>

                <Select onValueChange={setCourse} required>
                  <SelectTrigger>
                    <SelectValue placeholder="Course" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="SSC">School (SSC)</SelectItem>
                    <SelectItem value="CBSE">School (CBSE)</SelectItem>
                    <SelectItem value="JEE">JEE (Mains / Advanced)</SelectItem>
                    <SelectItem value="NEET">NEET</SelectItem>
                    <SelectItem value="MHT-CET">MHT-CET</SelectItem>
                    <SelectItem value="Foundation">Foundation</SelectItem>
                  </SelectContent>
                </Select>

                <Button type="submit" className="w-full mt-4">
                  Submit on WhatsApp
                </Button>
              </form>
            </>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center py-16"
            >
              <h2 className="text-2xl font-bold text-green-600">
                🎉 Enquiry Sent Successfully!
              </h2>
              <p className="mt-2 text-muted-foreground">
                We’ll contact you shortly.
              </p>
            </motion.div>
          )}
        </motion.div>
      </DialogContent>
    </Dialog>
  );
};

export default EnrollFormDialog;
