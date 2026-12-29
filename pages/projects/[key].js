import NextLink from 'next/link'
import Image from 'next/image'
import {
  Container,
  Box,
  Text,
  Heading,
  HStack,
  Link,
  Table,
  Thead,
  Tbody,
  Tr,
  Th,
  Td
} from '@chakra-ui/react'
import { IoLogoGithub, IoArrowForward, IoArrowBack } from 'react-icons/io5'
import Layout from '../../components/layouts/page'
import { useTranslation } from 'next-i18next'
import { serverSideTranslations } from 'next-i18next/serverSideTranslations'
import nextI18NextConfig from '../../next-i18next.config'
import { Eyebrow, CrystalDivider } from '../../components/frost'
import { caseStudies, caseStudyKeys } from '../../lib/case-studies'

// `code` spans in the case-study text render in mono ice; the rest is prose.
const Inline = ({ text }) =>
  text.split('`').map((part, i) =>
    i % 2 ? (
      <Box as="code" key={i} fontFamily="mono" fontSize="0.9em" color="ice">
        {part}
      </Box>
    ) : (
      part
    )
  )

const Figure = ({ src, alt, ratio = '16 / 9', priority = false }) => (
  <Box
    position="relative"
    aspectRatio={ratio}
    border="1px solid"
    borderColor="hairline"
    borderRadius="2px"
    overflow="hidden"
    bg="pane"
    my={8}
  >
    <Image
      src={src}
      alt={alt}
      fill
      priority={priority}
      sizes="(max-width: 768px) 100vw, 768px"
      style={{ objectFit: 'cover', objectPosition: 'top' }}
    />
  </Box>
)

const Section = ({ heading, paragraphs, items, code, table, image }) => (
  <Box as="section" mb={{ base: 12, md: 16 }}>
    <Heading as="h2" fontSize={{ base: '2xl', md: '3xl' }} mb={5}>
      {heading}
    </Heading>
    {paragraphs?.map(p => (
      <Text key={p} mb={4} maxW="62ch">
        <Inline text={p} />
      </Text>
    ))}
    {items && (
      <Box as="ul" pl={5} maxW="62ch">
        {items.map(item => (
          <Box as="li" key={item} mb={3} sx={{ '::marker': { color: 'ice' } }}>
            <Inline text={item} />
          </Box>
        ))}
      </Box>
    )}
    {code && (
      <Box
        as="pre"
        fontFamily="mono"
        fontSize="sm"
        lineHeight="1.7"
        bg="pane"
        border="1px solid"
        borderColor="hairline"
        borderRadius="2px"
        p={5}
        mt={2}
        overflowX="auto"
      >
        {code}
      </Box>
    )}
    {table && (
      <Box overflowX="auto" mt={2}>
        <Table size="sm" variant="simple">
          <Thead>
            <Tr>
              {table.head.map(h => (
                <Th
                  key={h}
                  fontFamily="mono"
                  color="rime"
                  borderColor="hairline"
                >
                  {h}
                </Th>
              ))}
            </Tr>
          </Thead>
          <Tbody>
            {table.rows.map(row => (
              <Tr key={row[0]}>
                {row.map((cell, i) => (
                  <Td
                    key={i}
                    borderColor="hairline"
                    fontFamily={i < 2 ? 'mono' : undefined}
                    color={i === 1 ? 'ice' : undefined}
                  >
                    <Inline text={cell} />
                  </Td>
                ))}
              </Tr>
            ))}
          </Tbody>
        </Table>
      </Box>
    )}
    {image && <Figure {...image} />}
  </Box>
)

const CaseStudy = ({ projectKey }) => {
  const { t } = useTranslation('common')
  const study = caseStudies[projectKey]

  return (
    <Layout
      title={`${study.title} — ${t('projects.caseStudy')}`}
      description={study.summary}
      image={study.hero.src}
    >
      <Container
        maxW="container.md"
        px={{ base: 4, md: 6 }}
        pt={{ base: 6, md: 14 }}
        pb={10}
      >
        <Link
          as={NextLink}
          href="/projects"
          fontFamily="mono"
          fontSize="sm"
          display="inline-flex"
          alignItems="center"
          gap={2}
          mb={10}
        >
          <IoArrowBack size={13} /> {t('projects.back')}
        </Link>

        <Eyebrow kanji="録" color="ice">
          {t('projects.caseStudy')}
        </Eyebrow>
        <Heading as="h1" fontSize={{ base: '4xl', md: '5xl' }} mb={4}>
          {study.title}
        </Heading>
        <Text fontSize={{ base: 'md', md: 'lg' }} maxW="56ch" mb={4}>
          {study.summary}
        </Text>
        <Text
          fontFamily="mono"
          fontSize="xs"
          color="ice"
          letterSpacing="0.08em"
          mb={5}
        >
          {study.tech}
        </Text>
        <HStack spacing={5}>
          {study.url && (
            <Link
              href={study.url}
              target="_blank"
              fontFamily="mono"
              fontSize="sm"
              display="inline-flex"
              alignItems="center"
              gap={2}
            >
              {t('projects.visit')} <IoArrowForward size={13} />
            </Link>
          )}
          {study.github && (
            <Link
              href={study.github}
              target="_blank"
              fontFamily="mono"
              fontSize="sm"
              display="inline-flex"
              alignItems="center"
              gap={2}
            >
              <IoLogoGithub size={14} /> {t('projects.source')}
            </Link>
          )}
        </HStack>

        <Figure {...study.hero} priority />
        <CrystalDivider my={{ base: 12, md: 16 }} />

        {study.sections.map(section => (
          <Section key={section.heading} {...section} />
        ))}
      </Container>
    </Layout>
  )
}

export async function getStaticPaths({ locales }) {
  return {
    paths: caseStudyKeys.flatMap(key =>
      locales.map(locale => ({ params: { key }, locale }))
    ),
    fallback: false
  }
}

export async function getStaticProps({ params, locale }) {
  return {
    props: {
      ...(await serverSideTranslations(locale, ['common'], nextI18NextConfig)),
      projectKey: params.key
    }
  }
}

export default CaseStudy
