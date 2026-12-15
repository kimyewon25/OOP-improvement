import {
  Badge,
  Box,
  Flex,
  Heading,
  ListItem,
  Text,
  UnorderedList,
  useColorModeValue
} from '@chakra-ui/react'

const ActivityCard = ({ activity }) => {
  const cardBg = useColorModeValue('whiteAlpha.700', 'whiteAlpha.100')
  const cardBorder = useColorModeValue('blackAlpha.100', 'whiteAlpha.200')
  const subTextColor = useColorModeValue('gray.600', 'whiteAlpha.700')

  return (
    <Box
      p={5}
      borderRadius="lg"
      bg={cardBg}
      borderWidth="1px"
      borderColor={cardBorder}
    >
      {activity.roleBadge ? (
        <Flex
          justify="space-between"
          align="baseline"
          wrap="wrap"
          gap={2}
          mb={2}
        >
          <Heading as="h4" size="sm">
            {activity.title}
          </Heading>
          <Badge colorScheme={activity.badgeColorScheme} variant="subtle">
            {activity.roleBadge}
          </Badge>
        </Flex>
      ) : (
        <Heading as="h4" size="sm" mb={2}>
          {activity.title}
        </Heading>
      )}

      {activity.highlights.length > 0 ? (
        <UnorderedList spacing={1.5} fontSize="sm" color={subTextColor} pl={1}>
          {activity.highlights.map(highlight => (
            <ListItem key={highlight}>{highlight}</ListItem>
          ))}
        </UnorderedList>
      ) : null}

      {activity.narrative ? (
        <Text
          fontSize="sm"
          lineHeight="1.8"
          color={subTextColor}
          mt={activity.highlights.length > 0 ? 3 : 0}
        >
          {activity.narrative}
        </Text>
      ) : null}
    </Box>
  )
}

export default ActivityCard
