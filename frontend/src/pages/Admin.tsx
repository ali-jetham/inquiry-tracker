import {
  Alert,
  AppShell,
  Button,
  Chip,
  Group,
  Loader,
  Select,
  Stack,
  Table,
  Text,
  Title,
} from "@mantine/core";
import {
  isRouteErrorResponse,
  useLoaderData,
  useNavigate,
  useNavigation,
  useRouteError,
  useSearchParams,
} from "react-router";
import { logout } from "../api/authApi";
import {
  getInquiryUrlState,
  INQUIRY_INTENTS,
  isInquiryIntent,
  inquiriesLoader,
} from "../api/inquiryApi";

export default function Admin() {
  const { inquiries, hasNextPage } = useLoaderData<typeof inquiriesLoader>();
  const navigate = useNavigate();
  const loading = useNavigation().state === "loading";
  const [searchParams, setSearchParams] = useSearchParams();
  const { page, order_by, intent } = getInquiryUrlState(searchParams);

  function updateSearchParams(update: (params: URLSearchParams) => void) {
    setSearchParams((current) => {
      const next = new URLSearchParams(current);
      update(next);
      return next;
    });
  }

  return (
    <AppShell padding="md" header={{ height: 60 }}>
      <AppShell.Header>
        <Group h="100%" px="md" justify="space-between">
          <Text fw={700}>Vesta Care</Text>
          <Button
            variant="subtle"
            onClick={() => {
              logout();
              navigate("/admin/login", { replace: true });
            }}
          >
            Log out
          </Button>
        </Group>
      </AppShell.Header>

      <AppShell.Main>
        <Stack>
          <Title order={1}>Inquiries</Title>

          <Group align="end" wrap="wrap">
            <Stack gap="xs">
              <Text size="sm" fw={500}>
                Intent
              </Text>
              <Chip.Group
                multiple
                value={intent}
                onChange={(values) =>
                  updateSearchParams((params) => {
                    params.delete("intent");
                    values
                      .filter(isInquiryIntent)
                      .forEach((value) => params.append("intent", value));
                    params.set("page", "1");
                  })
                }
              >
                <Group gap="xs">
                  {INQUIRY_INTENTS.map((value) => (
                    <Chip key={value} value={value}>
                      {value}
                    </Chip>
                  ))}
                </Group>
              </Chip.Group>
            </Stack>
            <Select
              label="Order by"
              data={["created_at", "updated_at"]}
              value={order_by}
              allowDeselect={false}
              onChange={(value) => {
                if (value === "created_at" || value === "updated_at") {
                  updateSearchParams((params) => {
                    params.set("order_by", value);
                    params.set("page", "1");
                  });
                }
              }}
            />
          </Group>

          <Table.ScrollContainer minWidth={1200}>
            <Table striped highlightOnHover>
              <Table.Thead>
                <Table.Tr>
                  <Table.Th>Name</Table.Th>
                  <Table.Th>Email</Table.Th>
                  <Table.Th>Phone</Table.Th>
                  <Table.Th>Message</Table.Th>
                  <Table.Th>Intent</Table.Th>
                  <Table.Th>Draft reply</Table.Th>
                  <Table.Th>Created</Table.Th>
                  <Table.Th>Updated</Table.Th>
                </Table.Tr>
              </Table.Thead>
              <Table.Tbody>
                {loading ? (
                  <Table.Tr>
                    <Table.Td colSpan={8}>
                      <Group justify="center">
                        <Loader size="sm" />
                        <Text>Loading inquiries...</Text>
                      </Group>
                    </Table.Td>
                  </Table.Tr>
                ) : inquiries.length === 0 ? (
                  <Table.Tr>
                    <Table.Td colSpan={8}>
                      <Text ta="center" c="dimmed">
                        No inquiries found.
                      </Text>
                    </Table.Td>
                  </Table.Tr>
                ) : (
                  inquiries.map((inquiry) => (
                    <Table.Tr key={inquiry.id}>
                      <Table.Td>{inquiry.name}</Table.Td>
                      <Table.Td>{inquiry.email}</Table.Td>
                      <Table.Td>{inquiry.phone}</Table.Td>
                      <Table.Td>{inquiry.message}</Table.Td>
                      <Table.Td>
                        {inquiry.intent ? (
                          <Chip readOnly size="xs" variant="outline">
                            {inquiry.intent}
                          </Chip>
                        ) : (
                          "-"
                        )}
                      </Table.Td>
                      <Table.Td>{inquiry.draft_reply ?? "-"}</Table.Td>
                      <Table.Td>{inquiry.created_at}</Table.Td>
                      <Table.Td>{inquiry.updated_at}</Table.Td>
                    </Table.Tr>
                  ))
                )}
              </Table.Tbody>
            </Table>
          </Table.ScrollContainer>

          <Group justify="center">
            <Button
              variant="default"
              disabled={loading || page === 1}
              onClick={() =>
                updateSearchParams((params) =>
                  params.set("page", String(page - 1)),
                )
              }
            >
              Previous
            </Button>
            <Text>Page {page}</Text>
            <Button
              variant="default"
              disabled={loading || !hasNextPage}
              onClick={() =>
                updateSearchParams((params) =>
                  params.set("page", String(page + 1)),
                )
              }
            >
              Next
            </Button>
          </Group>
        </Stack>
      </AppShell.Main>
    </AppShell>
  );
}

export function AdminErrorBoundary() {
  const error = useRouteError();
  const message = isRouteErrorResponse(error)
    ? `Could not load inquiries (${error.status}).`
    : error instanceof Error
      ? error.message
      : "Could not load inquiries.";

  return (
    <Alert color="red" title="Unable to load inquiries">
      {message}
    </Alert>
  );
}
