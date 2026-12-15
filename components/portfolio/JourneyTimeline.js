import { Box } from '@chakra-ui/react'
import { BioGroup, BioItem } from '../bio'

const JourneyTimeline = ({ steps }) => (
  <Box>
    {steps.map(step => (
      <BioGroup key={step.id} year={step.stepLabel}>
        <BioItem>
          <strong>{step.heading}</strong> — {step.description}
        </BioItem>
      </BioGroup>
    ))}
  </Box>
)

export default JourneyTimeline
