import { Skeleton } from "@/app/components";
import { Box, Card, Flex, Text } from "@radix-ui/themes";

const LoadingIssueDetailPage = async () => {
  return (
    <Box className="max-w-xl">
      <Skeleton />
      <Flex className="items-center" gap="3" my="2">
        <Skeleton width="5rem" />
        <Text>
          <Skeleton width="8rem" />
        </Text>
      </Flex>
      <Card className="prose">
        <Skeleton count={8} />
      </Card>
    </Box>
  );
};

export default LoadingIssueDetailPage;
