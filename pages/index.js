import { useReducer, useRef, useState } from 'react'
import { EmailIcon } from '@chakra-ui/icons'
import {
  Badge,
  Box,
  Button,
  Container,
  Divider,
  Flex,
  Heading,
  HStack,
  SimpleGrid,
  Stack,
  Text,
  chakra,
  useColorModeValue
} from '@chakra-ui/react'
import {
  IoCodeSlashOutline,
  IoLanguageOutline,
  IoLogoGithub,
  IoSparklesOutline
} from 'react-icons/io5'
import Paragraph from '../components/paragraph'
import ActivityCard from '../components/portfolio/ActivityCard'
import ContactSectionContent from '../components/portfolio/ContactSectionContent'
import JourneyTimeline from '../components/portfolio/JourneyTimeline'
import ProjectCard from '../components/portfolio/ProjectCard'
import ProjectExplorerToolbar from '../components/portfolio/ProjectExplorerToolbar'
import SectionContainer from '../components/portfolio/SectionContainer'
import SkillSectionContent from '../components/portfolio/SkillSectionContent'
import {
  ABOUT_INTERESTS,
  ACTIVITIES,
  CONTACTS,
  COURSEWORK,
  HERO_PILLARS,
  JOURNEY_STEPS,
  PROFILE_META,
  ProjectFilter,
  SKILLS,
  createDefaultProjectCatalog,
  createDefaultSectionManager
} from '../lib/portfolio/index.mjs'

const ProfileImage = chakra('img', {
  shouldForwardProp: prop =>
    ['width', 'height', 'src', 'alt', 'loading'].includes(prop)
})

const PILLAR_ICON_MAP = {
  language: IoLanguageOutline,
  sparkles: IoSparklesOutline,
  code: IoCodeSlashOutline
}

const Home = () => {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || ''
  const bannerBg = useColorModeValue('whiteAlpha.600', 'whiteAlpha.200')
  const profileRingColor = useColorModeValue(
    'whiteAlpha.900',
    'whiteAlpha.800'
  )
  const cardBg = useColorModeValue('whiteAlpha.700', 'whiteAlpha.100')
  const cardBorder = useColorModeValue('blackAlpha.100', 'whiteAlpha.200')
  const subTextColor = useColorModeValue('gray.600', 'whiteAlpha.700')
  const accentColor = useColorModeValue('teal.600', 'teal.200')

  const catalogRef = useRef(null)
  if (!catalogRef.current) {
    catalogRef.current = createDefaultProjectCatalog()
  }
  const filterRef = useRef(null)
  if (!filterRef.current) {
    filterRef.current = new ProjectFilter()
  }
  const sectionManagerRef = useRef(null)
  if (!sectionManagerRef.current) {
    sectionManagerRef.current = createDefaultSectionManager()
  }

  const catalog = catalogRef.current
  const filter = filterRef.current
  const sectionManager = sectionManagerRef.current

  const [, refreshView] = useReducer(count => count + 1, 0)
  const [validationError, setValidationError] = useState(null)

  const projectQuery = catalog.query(filter)
  const projectCategories = catalog.getAllCategories()
  const projectTags = catalog.getAllTags()

  const handleToggleSection = sectionKey => {
    sectionManager.toggleSection(sectionKey)
    refreshView()
  }

  const handleToggleProjectDetail = projectId => {
    sectionManager.toggleDetail('projects', projectId)
    refreshView()
  }

  const applyFilterChange = action => {
    try {
      action(filter)
      setValidationError(null)
      refreshView()
    } catch (error) {
      setValidationError(error.message || '유효하지 않은 필터 조건입니다.')
    }
  }

  const handleResetFilters = () => {
    filter.reset()
    setValidationError(null)
    refreshView()
  }

  const aboutSection = sectionManager.getSection('about')
  const projectsSection = sectionManager.getSection('projects')
  const skillsSection = sectionManager.getSection('skills')
  const activitiesSection = sectionManager.getSection('activities')
  const journeySection = sectionManager.getSection('journey')
  const contactSection = sectionManager.getSection('contact')

  return (
    <Container maxW="660px">
      <Box
        borderRadius="lg"
        mb={6}
        px={4}
        py={3}
        textAlign="center"
        bg={bannerBg}
        borderWidth="1px"
        borderColor={cardBorder}
        css={{ backdropFilter: 'blur(10px)' }}
      >
        <Text fontWeight="bold" fontSize="sm" color={accentColor}>
          {PROFILE_META.bannerTitle}
        </Text>
        <Text fontSize="xs" color={subTextColor} mt={0.5}>
          {PROFILE_META.bannerSubtitle}
        </Text>
      </Box>

      <Box display={{ md: 'flex' }} alignItems="center" mb={5}>
        <Box flexGrow={1}>
          <Heading as="h2" variant="page-title">
            {PROFILE_META.nameKo}{' '}
            <Text
              as="span"
              fontSize="xl"
              fontWeight="normal"
              color={subTextColor}
            >
              {PROFILE_META.nameEn}
            </Text>
          </Heading>
          <Text mt={1.5} fontSize="sm" fontWeight="medium" lineHeight="1.7">
            {PROFILE_META.affiliation}
          </Text>
          <Text fontSize="sm" color={subTextColor}>
            {PROFILE_META.teachingTrack}
          </Text>
        </Box>

        <Box
          flexShrink={0}
          mt={{ base: 4, md: 0 }}
          ml={{ md: 6 }}
          textAlign="center"
        >
          <Box
            borderColor={profileRingColor}
            borderWidth={2}
            borderStyle="solid"
            w="108px"
            h="108px"
            display="inline-block"
            borderRadius="full"
            overflow="hidden"
            boxShadow="md"
          >
            <ProfileImage
              src={`${basePath}${PROFILE_META.profileImage}`}
              alt={PROFILE_META.profileImageAlt}
              width="108"
              height="108"
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                objectPosition: 'center center'
              }}
            />
          </Box>
        </Box>
      </Box>

      <Box mb={8}>
        <Text fontSize="sm" lineHeight="1.8" color={subTextColor} mb={4}>
          {PROFILE_META.intro}
        </Text>

        <SimpleGrid columns={{ base: 1, sm: 3 }} spacing={3} mb={5}>
          {HERO_PILLARS.map(pillar => {
            const IconComponent = PILLAR_ICON_MAP[pillar.iconKey]
            return (
              <Box
                key={pillar.id}
                p={3.5}
                borderRadius="lg"
                bg={cardBg}
                borderWidth="1px"
                borderColor={cardBorder}
                css={{ backdropFilter: 'blur(6px)' }}
              >
                <HStack color={accentColor} mb={1} spacing={1.5}>
                  {IconComponent ? <IconComponent /> : null}
                  <Text fontWeight="bold" fontSize="sm">
                    {pillar.title}
                  </Text>
                </HStack>
                <Text fontSize="xs" color={subTextColor}>
                  {pillar.subtitle}
                </Text>
              </Box>
            )
          })}
        </SimpleGrid>

        <HStack justify="center" spacing={3}>
          <Button
            as="a"
            href={PROFILE_META.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            leftIcon={<IoLogoGithub />}
            variant="outline"
            colorScheme="teal"
            size="sm"
          >
            GitHub
          </Button>
          <Button
            as="a"
            href={PROFILE_META.emailHref}
            leftIcon={<EmailIcon />}
            colorScheme="teal"
            size="sm"
          >
            Contact Me
          </Button>
        </HStack>
      </Box>

      <SectionContainer
        sectionKey={aboutSection.key}
        step={aboutSection.step}
        title={aboutSection.title}
        delay={0.1}
        isExpanded={sectionManager.isExpanded(aboutSection.key)}
        onToggle={handleToggleSection}
      >
        {PROFILE_META.aboutParagraphs.map((paragraph, index) => (
          <Box key={paragraph} mt={index > 0 ? 3 : 0}>
            <Paragraph>{paragraph}</Paragraph>
          </Box>
        ))}

        <Box
          mt={5}
          p={4}
          borderRadius="lg"
          bg={cardBg}
          borderWidth="1px"
          borderColor={cardBorder}
        >
          <Text fontWeight="bold" fontSize="sm" mb={3} color={accentColor}>
            Technical Interests
          </Text>
          <SimpleGrid columns={{ base: 1, sm: 2 }} spacing={3} fontSize="xs">
            {ABOUT_INTERESTS.map(interest => (
              <Box key={interest.title}>
                <Text fontWeight="bold" mb={0.5}>
                  {interest.title}
                </Text>
                <Text color={subTextColor}>{interest.description}</Text>
              </Box>
            ))}
          </SimpleGrid>

          <Divider my={3.5} />

          <Text fontWeight="bold" fontSize="sm" mb={2} color={accentColor}>
            Education &amp; Relevant Coursework
          </Text>
          <Text fontSize="xs" fontWeight="medium" mb={2}>
            {PROFILE_META.educationTitle}
          </Text>
          <Flex wrap="wrap" gap={1.5}>
            {COURSEWORK.map(course => (
              <Badge
                key={course}
                variant="subtle"
                colorScheme="teal"
                fontSize="11px"
                px={2}
                py={0.5}
                borderRadius="md"
                textTransform="none"
              >
                {course}
              </Badge>
            ))}
          </Flex>
        </Box>
      </SectionContainer>

      <SectionContainer
        sectionKey={projectsSection.key}
        step={projectsSection.step}
        title={projectsSection.title}
        delay={0.18}
        isExpanded={sectionManager.isExpanded(projectsSection.key)}
        onToggle={handleToggleSection}
      >
        <ProjectExplorerToolbar
          criteria={filter}
          categories={projectCategories}
          tags={projectTags}
          totalCount={projectQuery.totalCount}
          matchedCount={projectQuery.matchedCount}
          validationError={validationError}
          onKeywordChange={keyword =>
            applyFilterChange(target => target.setKeyword(keyword))
          }
          onCategoryChange={category =>
            applyFilterChange(target => target.setCategory(category))
          }
          onToggleTag={tag =>
            applyFilterChange(target => target.toggleTag(tag))
          }
          onSortChange={sortBy =>
            applyFilterChange(target => target.setSortBy(sortBy))
          }
          onReset={handleResetFilters}
        />

        {projectQuery.matchedCount === 0 ? (
          <Box
            p={6}
            borderRadius="lg"
            bg={cardBg}
            borderWidth="1px"
            borderColor={cardBorder}
            textAlign="center"
            css={{ backdropFilter: 'blur(6px)' }}
          >
            <Text fontWeight="bold" fontSize="sm" mb={1}>
              조건에 일치하는 프로젝트가 없습니다.
            </Text>
            <Text fontSize="xs" color={subTextColor} mb={4}>
              검색어나 카테고리·태그 필터를 조정하거나 초기화해 보세요.
            </Text>
            <Button
              size="sm"
              colorScheme="teal"
              onClick={handleResetFilters}
            >
              필터 초기화
            </Button>
          </Box>
        ) : (
          <Stack spacing={4}>
            {projectQuery.items.map(project => (
              <ProjectCard
                key={project.id}
                project={project}
                selectedTags={filter.selectedTags}
                isDetailExpanded={sectionManager.isDetailOpen(
                  'projects',
                  project.id
                )}
                onToggleTag={tag =>
                  applyFilterChange(target => target.toggleTag(tag))
                }
                onToggleDetail={handleToggleProjectDetail}
              />
            ))}
          </Stack>
        )}
      </SectionContainer>

      <SectionContainer
        sectionKey={skillsSection.key}
        step={skillsSection.step}
        title={skillsSection.title}
        delay={0.24}
        isExpanded={sectionManager.isExpanded(skillsSection.key)}
        onToggle={handleToggleSection}
      >
        <SkillSectionContent entries={SKILLS} />
      </SectionContainer>

      <SectionContainer
        sectionKey={activitiesSection.key}
        step={activitiesSection.step}
        title={activitiesSection.title}
        delay={0.28}
        isExpanded={sectionManager.isExpanded(activitiesSection.key)}
        onToggle={handleToggleSection}
      >
        <Stack spacing={4}>
          {ACTIVITIES.map(activity => (
            <ActivityCard key={activity.id} activity={activity} />
          ))}
        </Stack>
      </SectionContainer>

      <SectionContainer
        sectionKey={journeySection.key}
        step={journeySection.step}
        title={journeySection.title}
        delay={0.32}
        isExpanded={sectionManager.isExpanded(journeySection.key)}
        onToggle={handleToggleSection}
      >
        <JourneyTimeline steps={JOURNEY_STEPS} />
      </SectionContainer>

      <SectionContainer
        sectionKey={contactSection.key}
        step={contactSection.step}
        title={contactSection.title}
        delay={0.36}
        isExpanded={sectionManager.isExpanded(contactSection.key)}
        onToggle={handleToggleSection}
      >
        <ContactSectionContent
          contacts={CONTACTS}
          footerTitle={PROFILE_META.footerTitle}
          footerSubtitle={PROFILE_META.footerSubtitle}
        />
      </SectionContainer>
    </Container>
  )
}

export default Home
