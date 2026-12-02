import { describe, it, expect } from 'vitest'
import {
  personalInfo,
  experience,
  skillCategories,
  resumeDownloads,
  projects,
  education,
  stats,
  navLinks,
  type ExperienceItem,
  type SkillCategory,
  type ProjectItem,
  type EducationItem,
  type ResumeDownload,
} from '@/lib/constants'

describe('personalInfo', () => {
  it('has the correct name', () => {
    expect(personalInfo.name).toBe('Himanshu Shrivastava')
  })

  it('has a valid email address', () => {
    expect(personalInfo.email).toMatch(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)
  })

  it('has a LinkedIn URL', () => {
    expect(personalInfo.linkedin).toContain('linkedin.com')
  })

  it('has a GitHub URL', () => {
    expect(personalInfo.github).toContain('github.com')
  })

  it('has a non-empty summary', () => {
    expect(personalInfo.summary.length).toBeGreaterThan(100)
  })

  it('has a title', () => {
    expect(personalInfo.title).toBe('Senior Software Engineer')
  })
})

describe('experience', () => {
  it('has at least 5 experience items', () => {
    expect(experience.length).toBeGreaterThanOrEqual(5)
  })

  it('each item has required fields', () => {
    experience.forEach((item: ExperienceItem) => {
      expect(item.company).toBeTruthy()
      expect(item.role).toBeTruthy()
      expect(item.period).toBeTruthy()
      expect(item.achievements).toBeInstanceOf(Array)
      expect(item.achievements.length).toBeGreaterThan(0)
      expect(typeof item.isCurrent).toBe('boolean')
    })
  })

  it('first item is the most recent (Incubyte)', () => {
    expect(experience[0].company).toBe('Incubyte')
    expect(experience[0].isCurrent).toBe(true)
  })

  it('most recent item has no endDate of "present"', () => {
    const current = experience.find((e) => e.isCurrent)
    expect(current).toBeDefined()
    expect(current?.endDate).toBe('present')
  })

  it('non-current items have proper endDate format', () => {
    experience
      .filter((e) => !e.isCurrent)
      .forEach((item) => {
        expect(item.endDate).toMatch(/^\d{4}-\d{2}$/)
      })
  })
})

describe('skillCategories', () => {
  it('has exactly 8 skill categories', () => {
    expect(skillCategories).toHaveLength(8)
  })

  it('each category has required fields', () => {
    skillCategories.forEach((cat: SkillCategory) => {
      expect(cat.name).toBeTruthy()
      expect(cat.icon).toBeTruthy()
      expect(cat.skills).toBeInstanceOf(Array)
      expect(cat.skills.length).toBeGreaterThan(0)
    })
  })

  it('includes TypeScript in Languages category', () => {
    const languages = skillCategories.find((c) => c.name === 'Languages')
    expect(languages?.skills).toContain('TypeScript')
  })

  it('includes AWS in Cloud & DevOps category', () => {
    const cloud = skillCategories.find((c) => c.name === 'Cloud & DevOps')
    expect(cloud?.skills).toContain('AWS')
  })

  it('includes AI Engineering category', () => {
    const ai = skillCategories.find((c) => c.name === 'AI Engineering')
    expect(ai).toBeDefined()
    expect(ai?.skills).toContain('Claude Code')
  })

  it('includes Testing category', () => {
    const testing = skillCategories.find((c) => c.name === 'Testing')
    expect(testing).toBeDefined()
    expect(testing?.skills).toContain('Jest')
    expect(testing?.icon).toBe('TestTube')
  })
})

describe('resumeDownloads', () => {
  it('has exactly 5 resume downloads', () => {
    expect(resumeDownloads).toHaveLength(5)
  })

  it('each download has required fields', () => {
    resumeDownloads.forEach((item: ResumeDownload) => {
      expect(item.roleLevel).toBeTruthy()
      expect(item.label).toBeTruthy()
      expect(item.file).toMatch(/\.pdf$/)
    })
  })

  it('marks Senior Software Engineer as default', () => {
    const defaults = resumeDownloads.filter((item) => item.isDefault)
    expect(defaults).toHaveLength(1)
    expect(defaults[0].label).toBe('Senior Software Engineer')
  })
})

describe('projects', () => {
  it('has exactly 4 projects', () => {
    expect(projects).toHaveLength(4)
  })

  it('each project has required fields', () => {
    projects.forEach((project: ProjectItem) => {
      expect(project.name).toBeTruthy()
      expect(project.slug).toBeTruthy()
      expect(project.tagline).toBeTruthy()
      expect(project.description).toBeTruthy()
      expect(project.techStack).toBeInstanceOf(Array)
      expect(project.techStack.length).toBeGreaterThan(0)
      expect(project.highlights).toBeInstanceOf(Array)
      expect(project.highlights.length).toBeGreaterThan(0)
    })
  })

  it('contains Credit Ops Automation Platform', () => {
    expect(projects.map((p) => p.name)).toContain('Credit Ops Automation Platform')
  })

  it('contains Procurement Performance Suite', () => {
    expect(projects.map((p) => p.name)).toContain('Procurement Performance Suite')
  })

  it('contains Multi-Channel Tournament Bot', () => {
    expect(projects.map((p) => p.name)).toContain('Multi-Channel Tournament Bot')
  })

  it('contains LinkedIn MCP Server', () => {
    expect(projects.map((p) => p.name)).toContain('LinkedIn MCP Server')
  })

  it('maps each project to a case study slug', () => {
    expect(projects.map((p) => p.slug)).toEqual([
      'credit-ops-automation',
      'procurement-performance-suite',
      'multi-channel-tournament-bot',
      'linkedin-mcp-server',
    ])
  })
})

describe('education', () => {
  it('has exactly 3 education items', () => {
    expect(education).toHaveLength(3)
  })

  it('each item has a degree and institution', () => {
    education.forEach((item: EducationItem) => {
      expect(item.degree).toBeTruthy()
      expect(item.institution).toBeTruthy()
    })
  })

  it('first item is the bachelor degree from RGPV', () => {
    expect(education[0].degree).toContain('Bachelor')
    expect(education[0].institution).toContain('RGPV')
    expect(education[0].year).toBe('2014')
  })
})

describe('stats', () => {
  it('has exactly 4 stats', () => {
    expect(stats).toHaveLength(4)
  })

  it('contains years experience', () => {
    const yearsExp = stats.find((s) => s.label === 'Years Experience')
    expect(yearsExp).toBeDefined()
    expect(yearsExp?.value).toBe('9+')
  })

  it('contains users served stat', () => {
    const users = stats.find((s) => s.label === 'Users Served')
    expect(users?.value).toBe('1M+')
  })
})

describe('navLinks', () => {
  it('has nav links defined', () => {
    expect(navLinks.length).toBeGreaterThan(0)
  })

  it('each link has label and href', () => {
    navLinks.forEach((link) => {
      expect(link.label).toBeTruthy()
      expect(link.href).toBeTruthy()
    })
  })

  it('contains a Writing link', () => {
    const blogLink = navLinks.find((l) => l.label === 'Writing')
    expect(blogLink).toBeDefined()
    expect(blogLink?.href).toBe('/blog')
  })

  it('contains a Case Studies link', () => {
    const caseStudiesLink = navLinks.find((l) => l.label === 'Case Studies')
    expect(caseStudiesLink).toBeDefined()
    expect(caseStudiesLink?.href).toBe('/case-studies')
  })
})
