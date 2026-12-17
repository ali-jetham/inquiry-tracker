import {
  Alert,
  Button,
  Container,
  PasswordInput,
  Stack,
  TextInput,
  Title,
} from "@mantine/core";
import { useForm } from "@mantine/form";
import { AlertCircleIcon } from "lucide-react";
import { zod4Resolver } from "mantine-form-zod-resolver";
import { useState } from "react";
import { useNavigate } from "react-router";
import { z } from "zod";
import { login } from "../api/authApi";

const loginSchema = z.object({
  user: z.string().min(1, "Enter your username"),
  password: z.string().min(1, "Enter your password"),
});

export default function Login() {
  const navigate = useNavigate();
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const form = useForm({
    mode: "uncontrolled",
    initialValues: {
      user: "",
      password: "",
    },
    validate: zod4Resolver(loginSchema),
  });

  return (
    <Container size="xs" py="xl">
      <Title order={1} mb="md">
        Admin login
      </Title>
      <form
        onSubmit={form.onSubmit(async (values) => {
          setLoading(true);
          setError(null);

          try {
            await login(values);
            navigate("/admin", { replace: true });
          } catch (loginError) {
            setError(
              loginError instanceof Error
                ? loginError.message
                : "Login failed.",
            );
          } finally {
            setLoading(false);
          }
        })}
      >
        <Stack>
          <TextInput
            label="Username"
            autoComplete="username"
            withAsterisk
            key={form.key("user")}
            {...form.getInputProps("user")}
          />
          <PasswordInput
            label="Password"
            autoComplete="current-password"
            withAsterisk
            key={form.key("password")}
            {...form.getInputProps("password")}
          />
          {error && <Alert icon={< AlertCircleIcon />} color="red">{error}</Alert>}
          <Button type="submit" loading={loading}>
            Log in
          </Button>
        </Stack>
      </form>
    </Container>
  );
}
