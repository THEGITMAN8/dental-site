"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { CalendarIcon, CheckCircle2Icon } from "lucide-react";
import { useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { bookAppointment } from "@/app/actions/book";
import { useSiteUi } from "@/components/providers/SiteUiProvider";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { services, type ServiceId } from "@/lib/content";

const formSchema = z.object({
  name: z.string().min(2, "Please enter your name"),
  email: z.email(),
  phone: z.string().min(8, "Include area code"),
});

type FormValues = z.infer<typeof formSchema>;

function dateKey(d: Date) {
  return d.toISOString().slice(0, 10);
}

function dateLabel(d: Date) {
  return d.toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
  });
}

const timeSlots = [
  "8:00a",
  "9:00a",
  "10:30a",
  "12:00p",
  "1:30p",
  "3:00p",
  "4:30p",
] as const;

function nextWeekdayDates(count: number): Date[] {
  const out: Date[] = [];
  const d = new Date();
  d.setHours(12, 0, 0, 0);
  while (out.length < count) {
    d.setDate(d.getDate() + 1);
    const wd = d.getDay();
    if (wd !== 0 && wd !== 6) {
      out.push(new Date(d));
    }
  }
  return out;
}

export function BookDialog() {
  const { bookNonce } = useSiteUi();
  return <BookDialogInner key={bookNonce} />;
}

function BookDialogInner() {
  const { bookOpen, closeBook, bookPrefillServiceId } = useSiteUi();
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [serviceId, setServiceId] = useState<ServiceId | null>(
    bookPrefillServiceId ?? null,
  );
  const [date, setDate] = useState<Date | null>(null);
  const [time, setTime] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const dates = useMemo(() => nextWeekdayDates(12), []);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: { name: "", email: "", phone: "" },
  });

  const handleOpenChange = (open: boolean) => {
    if (!open) closeBook();
  };

  const canStep2 = serviceId !== null;
  const canStep3 = date && time;

  const onSubmit = form.handleSubmit(async (values) => {
    if (!serviceId || !date || !time) return;
    setSubmitting(true);
    await bookAppointment({
      serviceId,
      date: dateKey(date),
      time,
      name: values.name,
      email: values.email,
      phone: values.phone,
    });
    setSubmitting(false);
    setStep(4);
  });

  return (
    <Dialog open={bookOpen} onOpenChange={handleOpenChange}>
      <DialogContent
        className="max-h-[90vh] overflow-y-auto sm:max-w-lg"
        showCloseButton
      >
        {step < 4 ? (
          <>
            <DialogHeader>
              <DialogTitle className="font-heading text-2xl">
                Book a visit
              </DialogTitle>
              <DialogDescription>
                Demo flow — no data is stored. Step {step} of 3.
              </DialogDescription>
            </DialogHeader>

            {step === 1 ? (
              <div className="grid gap-2">
                <p className="text-sm font-medium text-foreground">Choose a focus</p>
                <div className="flex flex-wrap gap-2">
                  {services.map((s) => (
                    <Button
                      key={s.id}
                      type="button"
                      size="sm"
                      variant={serviceId === s.id ? "default" : "outline"}
                      onClick={() => setServiceId(s.id)}
                    >
                      {s.title}
                    </Button>
                  ))}
                </div>
              </div>
            ) : null}

            {step === 2 ? (
              <div className="grid gap-4">
                <div className="grid gap-2">
                  <p className="flex items-center gap-2 text-sm font-medium text-foreground">
                    <CalendarIcon className="size-4" aria-hidden />
                    Pick a day
                  </p>
                  <div className="flex max-h-40 flex-wrap gap-2 overflow-y-auto pr-1">
                    {dates.map((d) => (
                      <Button
                        key={d.toISOString()}
                        type="button"
                        size="sm"
                        variant={date && dateKey(date) === dateKey(d) ? "default" : "outline"}
                        onClick={() => setDate(d)}
                      >
                        {dateLabel(d)}
                      </Button>
                    ))}
                  </div>
                </div>
                <div className="grid gap-2">
                  <p className="text-sm font-medium text-foreground">Time</p>
                  <div className="flex flex-wrap gap-2">
                    {timeSlots.map((t) => (
                      <Button
                        key={t}
                        type="button"
                        size="sm"
                        variant={time === t ? "default" : "outline"}
                        onClick={() => setTime(t)}
                      >
                        {t}
                      </Button>
                    ))}
                  </div>
                </div>
              </div>
            ) : null}

            {step === 3 ? (
              <form className="grid gap-4" onSubmit={onSubmit}>
                <div className="grid gap-2">
                  <Label htmlFor="book-name">Full name</Label>
                  <Input id="book-name" autoComplete="name" {...form.register("name")} />
                  {form.formState.errors.name ? (
                    <p className="text-xs text-destructive">{form.formState.errors.name.message}</p>
                  ) : null}
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="book-email">Email</Label>
                  <Input
                    id="book-email"
                    type="email"
                    autoComplete="email"
                    {...form.register("email")}
                  />
                  {form.formState.errors.email ? (
                    <p className="text-xs text-destructive">{form.formState.errors.email.message}</p>
                  ) : null}
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="book-phone">Phone</Label>
                  <Input
                    id="book-phone"
                    type="tel"
                    autoComplete="tel"
                    {...form.register("phone")}
                  />
                  {form.formState.errors.phone ? (
                    <p className="text-xs text-destructive">{form.formState.errors.phone.message}</p>
                  ) : null}
                </div>
                <DialogFooter className="gap-2 sm:justify-between">
                  <Button type="button" variant="ghost" onClick={() => setStep(2)}>
                    Back
                  </Button>
                  <Button type="submit" disabled={submitting}>
                    {submitting ? "Sending…" : "Submit request"}
                  </Button>
                </DialogFooter>
              </form>
            ) : null}

            {step < 3 ? (
              <DialogFooter className="gap-2 sm:justify-between">
                {step > 1 ? (
                  <Button type="button" variant="ghost" onClick={() => setStep((s) => (s > 1 ? ((s - 1) as 1 | 2 | 3) : s))}>
                    Back
                  </Button>
                ) : (
                  <span />
                )}
                {step === 1 ? (
                  <Button type="button" disabled={!canStep2} onClick={() => setStep(2)}>
                    Continue
                  </Button>
                ) : null}
                {step === 2 ? (
                  <Button type="button" disabled={!canStep3} onClick={() => setStep(3)}>
                    Continue
                  </Button>
                ) : null}
              </DialogFooter>
            ) : null}
          </>
        ) : (
          <div className="flex flex-col items-center gap-4 py-6 text-center">
            <CheckCircle2Icon className="size-14 text-primary" aria-hidden />
            <div>
              <DialogTitle className="font-heading text-2xl">You&apos;re on the list</DialogTitle>
              <DialogDescription className="mt-2 text-base">
                Thanks—this is a demo, so no appointment was created. In production this would email
                the front desk.
              </DialogDescription>
            </div>
            <Button type="button" onClick={() => closeBook()}>
              Close
            </Button>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
