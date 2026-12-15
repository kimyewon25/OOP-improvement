import {
  ChevronDownIcon,
  ChevronUpIcon,
  ExternalLinkIcon
} from '@chakra-ui/icons'
import {
  Badge,
  Box,
  Button,
  Divider,
  Flex,
  Heading,
  HStack,
  ListItem,
  Text,
  UnorderedList,
  useColorModeValue
} from '@chakra-ui/react'
import { IoTrophyOutline } from 'react-icons/io5'

const ProjectCard = ({
  project,
  selectedTags = [],
  isDetailExpanded = false,
  onToggleTag,
  onToggleDetail
}) => {
  const cardBg = useColorModeValue('whiteAlpha.700', 'whiteAlpha.100')
  const subtleBg = useColorModeValue('blackAlpha.50', 'whiteAlpha.50')
  const cardBorder = useColorModeValue('blackAlpha.100', 'whiteAlpha.200')
  const subTextColor = useColorModeValue('gray.600', 'whiteAlpha.700')
  const accentColor = useColorModeValue('teal.600', 'teal.200')

  const selectedTagsLower = new Set(
    selectedTags.map(tag => tag.toLowerCase())
  )
  const detailId = `project-detail-${project.id}`

  return (
    <Box
      p={5}
      borderRadius="lg"
      bg={cardBg}
      borderWidth="1px"
      borderColor={cardBorder}
      css={{ backdropFilter: 'blur(6px)' }}
    >
      <Flex align="center" justify="space-between" wrap="wrap" gap={2} mb={2}>
        <HStack spacing={2} wrap="wrap">
          <Badge colorScheme="teal" px={2} py={0.5} borderRadius="md">
            {project.categoryBadge}
          </Badge>
          {project.statusBadge ? (
            <Badge variant="subtle" colorScheme={project.statusColorScheme}>
              {project.statusBadge}
            </Badge>
          ) : null}
        </HStack>

        {project.recognition ? (
          <HStack spacing={1} fontSize="xs" color={subTextColor}>
            <IoTrophyOutline />
            <Text>{project.recognition}</Text>
          </HStack>
        ) : null}
      </Flex>

      <Heading as="h4" size="md" mt={1} mb={1}>
        {project.title}
      </Heading>
      <Text fontWeight="semibold" fontSize="sm" color={accentColor} mb={2}>
        {project.subtitle}
      </Text>
      <Text fontSize="sm" color={subTextColor} mb={3} lineHeight="1.65">
        {project.summary}
      </Text>

      {project.links.length > 0 ? (
        <HStack spacing={2} mb={3} wrap="wrap">
          {project.links.map(link => (
            <Button
              key={link.href}
              as="a"
              href={link.href}
              target={link.external ? '_blank' : undefined}
              rel={link.external ? 'noopener noreferrer' : undefined}
              size="xs"
              variant={link.variant}
              colorScheme="teal"
              rightIcon={<ExternalLinkIcon />}
            >
              {link.label}
            </Button>
          ))}
        </HStack>
      ) : null}

      <Flex align="center" justify="space-between" wrap="wrap" gap={2}>
        <Flex wrap="wrap" gap={1.5}>
          {project.tags.map(tag => {
            const isSelected = selectedTagsLower.has(tag.toLowerCase())
            return (
              <Badge
                key={tag}
                as="button"
                type="button"
                onClick={() => onToggleTag(tag)}
                colorScheme={isSelected ? 'teal' : undefined}
                variant={isSelected ? 'solid' : 'subtle'}
                bg={isSelected ? undefined : subtleBg}
                fontSize="11px"
                px={2}
                py={0.5}
                borderRadius="md"
                textTransform="none"
                cursor="pointer"
                aria-pressed={isSelected}
              >
                {tag}
              </Badge>
            )
          })}
        </Flex>

        <Button
          size="xs"
          variant="ghost"
          colorScheme="teal"
          onClick={() => onToggleDetail(project.id)}
          aria-expanded={isDetailExpanded}
          aria-controls={detailId}
          rightIcon={isDetailExpanded ? <ChevronUpIcon /> : <ChevronDownIcon />}
        >
          {isDetailExpanded ? '상세 접기' : '상세 보기'}
        </Button>
      </Flex>

      {isDetailExpanded ? (
        <Box id={detailId} mt={3}>
          <Divider mb={3} borderColor={cardBorder} />
          <Flex wrap="wrap" gap={3} fontSize="xs" color={subTextColor} mb={2.5}>
            <Text>
              <strong>Category:</strong> {project.category}
            </Text>
            {project.awarded ? (
              <Text color={accentColor}>
                <strong>Awarded Project</strong>
              </Text>
            ) : null}
          </Flex>
          <UnorderedList spacing={1.5} fontSize="sm" color={subTextColor} pl={1}>
            {project.highlights.map(highlight => (
              <ListItem key={highlight}>{highlight}</ListItem>
            ))}
          </UnorderedList>
        </Box>
      ) : null}
    </Box>
  )
}

export default ProjectCard
