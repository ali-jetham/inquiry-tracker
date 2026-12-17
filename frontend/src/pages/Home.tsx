import { Button, Center, Image, SimpleGrid, Stack, Text, Title } from "@mantine/core";
import { SendIcon } from "lucide-react";
import { Link } from "react-router";

export default function Home() {
  return (
    <Center>
      <SimpleGrid cols={{ base: 1, md: 2 }}>
        <Stack align="flex-start" justify="center">
          <Text tt="uppercase" size="sm"
            c="teal"
            fw={600}
          >
            Care that comes to you
          </Text>
          <Title order={1}
          >
            <Text span inherit variant="gradient"
              gradient={{ from: 'teal', to: 'cyan', deg: 90 }}
            >
              Feel better, at home.
            </Text>
          </Title>
          <Text c="gray" >
            Thoughtful, convenient care from doctors who meet you where you are.
          </Text>
          <Button
            leftSection={<SendIcon />}
            component={Link}
            to="/form"
          >Inquire Now</Button>
        </Stack>
        <Image
          src="/hero.svg"
          alt="Hero"
          width="auto"
          height="auto"
        />
      </SimpleGrid>
    </Center>

  )
}