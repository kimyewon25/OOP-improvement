import {
  Badge,
  Box,
  Flex,
  HStack,
  SimpleGrid,
  Stack,
  Text,
  useColorModeValue
} from '@chakra-ui/react'

const SkillPill = ({ icons, label, basePath, cardBg, cardBorder }) => (
  <HStack
    px={3}
    py={2}
    borderRadius="md"
    bg={cardBg}
    borderWidth="1px"
    borderColor={cardBorder}
    spacing={2}
  >
    {icons.length > 0 ? (
      <HStack spacing={1}>
        {icons.map(item => (
          <Box
            key={item.alt}
            as="img"
            src={`${basePath}${item.src}`}
            alt={item.alt}
            w="18px"
            h="18px"
          />
        ))}
      </HStack>
    ) : null}
    <Text fontSize="sm" fontWeight="medium">
      {label}
    </Text>
  </HStack>
)

const SKILL_GROUPS = [
  { key: 'languages', label: 'Programming Languages' },
  { key: 'frameworks', label: 'Frameworks & Tools' },
  { key: 'ai', label: 'AI & Data' }
]

const SkillSectionContent = ({ entries }) => {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || ''
  const cardBg = useColorModeValue('whiteAlpha.700', 'whiteAlpha.100')
  const cardBorder = useColorModeValue('blackAlpha.100', 'whiteAlpha.200')
  const subTextColor = useColorModeValue('gray.600', 'whiteAlpha.700')

  const certifications = entries.filter(item => item.group === 'certifications')

  return (
    <Stack spacing={4}>
      {SKILL_GROUPS.map(group => {
        const items = entries.filter(item => item.group === group.key)
        if (items.length === 0) {
          return null
        }
        return (
          <Box key={group.key}>
            <Text fontSize="xs" fontWeight="bold" color={subTextColor} mb={2}>
              {group.label}
            </Text>
            <Flex wrap="wrap" gap={2}>
              {items.map(item => (
                <SkillPill
                  key={item.id}
                  icons={item.icons}
                  label={item.title}
                  basePath={basePath}
                  cardBg={cardBg}
                  cardBorder={cardBorder}
                />
              ))}
            </Flex>
          </Box>
        )
      })}

      {certifications.length > 0 ? (
        <Box pt={2}>
          <Text fontSize="xs" fontWeight="bold" color={subTextColor} mb={2}>
            Certifications &amp; Proficiency
          </Text>
          <SimpleGrid columns={{ base: 1, sm: 3 }} spacing={3}>
            {certifications.map(cert => (
              <Box
                key={cert.id}
                p={4}
                borderRadius="lg"
                bg={cardBg}
                borderWidth="1px"
                borderColor={cardBorder}
              >
                <Badge colorScheme={cert.badgeColorScheme} mb={2}>
                  {cert.badge}
                </Badge>
                <Text fontWeight="bold">{cert.title}</Text>
                <Text fontSize="xs" color={subTextColor} mt={1}>
                  {cert.detail}
                </Text>
              </Box>
            ))}
          </SimpleGrid>
        </Box>
      ) : null}
    </Stack>
  )
}

export default SkillSectionContent
