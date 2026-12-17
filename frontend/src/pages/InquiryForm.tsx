import {
  Alert,
  Button,
  Container,
  PhoneInput,
  Stack,
  TextInput,
  Textarea,
  Title
} from "@mantine/core";
import { useForm } from "@mantine/form";
import { zod4Resolver } from "mantine-form-zod-resolver";
import { useState } from "react";
import { z } from "zod";
import { submitInquiry } from "../api/inquiryApi";

const inquirySchema = z.object({
  name: z.string().trim().min(1, "Enter your name").max(100, "Name is too long"),
  email: z
    .string()
    .trim()
    .min(1, "Enter your email address")
    .max(254, "Email address is too long")
    .refine(
      (value) => z.email().safeParse(value).success,
      "Enter a valid email address",
    ),
  phone: z
    .string()
    .trim()
    .min(1, "Enter your phone number")
    .pipe(z.e164("Enter a valid phone number"))
    .refine(
      (value) => value.replace(/\D/g, "").length > 3,
      "Enter your phone number",
    ),
  message: z
    .string()
    .trim()
    .min(1, "Enter a message")
    .max(1000, "Message must be 1000 characters or fewer"),
});

export default function InquiryForm() {
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const form = useForm({
    mode: "uncontrolled",
    initialValues: {
      name: "",
      email: "",
      phone: "+971",
      message: "",
    },
    validate: zod4Resolver(inquirySchema),
  });

  return (
    <Container size="sm">
      <Stack>
        <Title order={1}>Send an inquiry</Title>
        {submitted && (
          <Alert color="green" title="Inquiry sent">
            Thanks! We will get back to you soon.
          </Alert>
        )}
        {submitError && (
          <Alert color="red" title="Unable to send inquiry">
            {submitError}
          </Alert>
        )}
        <form
          onSubmit={form.onSubmit(async (values) => {
            setSubmitting(true);
            setSubmitError(null);
            setSubmitted(false);

            try {
              await submitInquiry(inquirySchema.parse(values));
              form.reset();
              setSubmitted(true);
            } catch {
              setSubmitError("Could not send your inquiry. Please try again.");
            } finally {
              setSubmitting(false);
            }
          })}
        >
          <Stack>
            <TextInput
              label="Name"
              placeholder="Your name"
              withAsterisk
              key={form.key("name")}
              {...form.getInputProps("name")}
            />
            <TextInput
              label="Email"
              placeholder="you@example.com"
              withAsterisk
              key={form.key("email")}
              {...form.getInputProps("email")}
            />
            <PhoneInput
              label="Phone Number"
              withAsterisk
              defaultCountry="ae"
              renderFlag={(country) => (
                <img
                  src={`https://hatscripts.github.io/circle-flags/flags/${country?.iso2 ?? 'xx'}.svg`}
                  alt={country?.name ?? 'Select country'}
                  style={{ width: 20, height: 20, borderRadius: 20 }}
                />
              )}
              key={form.key("phone")}
              {...form.getInputProps("phone")}
            />
            <Textarea
              label="Message"
              placeholder="How can we help?"
              minRows={4}
              maxLength={1000}
              withAsterisk
              resize="vertical"
              key={form.key("message")}
              {...form.getInputProps("message")}
            />
            <Button type="submit" loading={submitting}>
              Send inquiry
            </Button>
          </Stack>
        </form>
      </Stack>
    </Container>
  );
}
