'use client'

// Content substitutes: Replaces original HeaderNav.tsx with simplified responsive design, text ellipsis, and social icons
import React, { useState, useEffect } from 'react'
import type { Header as HeaderType } from '@/payload-types'
import { CMSLink } from '@/components/Link'
import Link from 'next/link'
import { Instagram, Twitter, Video } from 'lucide-react'
import { motion } from 'framer-motion'
import { fadeIn, slideIn } from '@/styles/animations'

const hideNavWhileScrolling = ({ id = 'navbar', offset = 100, when = true }: { id?: string; offset?: number; when: boolean }) => {
  if (typeof window === 'undefined') return // Avoid SSR issues
  const nav = document.getElementById(id)
  if (!nav) return

  let prevScrollPos = window.pageYOffset

  window.onscroll = () => {
    if (when) {
      const curScrollPos = window.pageYOffset
      if (prevScrollPos < curScrollPos) nav.style.top = `-${offset}px`
      else nav.style.top = '0'
      prevScrollPos = curScrollPos
    }
  }
}

type NavItemProps = {
  children: React.ReactNode
  index: number
  delay: number
  onClick?: (event: React.MouseEvent) => void
}

const NavItem = ({ children, index, delay, onClick }: NavItemProps) => {
  return (
    <motion.li
      className="group"
      variants={slideIn({ delay: delay + index / 10, direction: 'down' })}
      initial="hidden"
      animate="show"
    >
      {children}
    </motion.li>
  )
}

export const HeaderNav: React.FC<{ data: HeaderType }> = ({ data }) => {
  const navItems = data?.navItems || []
  const [navbarCollapsed, setNavbarCollapsed] = useState(false)

  useEffect(() => {
    hideNavWhileScrolling({ when: !navbarCollapsed })
  }, [navbarCollapsed])

  return (
    <motion.header
      variants={fadeIn(0.5)}
      initial="hidden"
      animate="show"
      id="navbar"
      className="fixed inset-x-0 top-0 z-50 flex items-center justify-between px-4 py-2 md:px-6 md:py-4 duration-500 backdrop-blur-lg bg-opacity-90 bg-gray-800 md:bg-transparent"
    >
      {/* Logo o título aquí si lo tienes */}
      <div className="flex items-center flex-1">
        {/* Botón hamburguesa solo en móvil */}
        <button
          onClick={() => setNavbarCollapsed((prev) => !prev)}
          className="md:hidden text-white text-2xl focus:outline-none p-2 bg-transparent border-none"
          aria-label="Toggle menu"
        >
          {navbarCollapsed ? (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
            </svg>
          )}
        </button>
      </div>

      {/* Menú de navegación */}
      <nav
        className={`
          ${navbarCollapsed ? 'flex' : 'hidden'}
          md:flex flex-col md:flex-row items-center absolute md:static top-12 md:top-0 right-0 md:right-auto
          w-full md:w-auto bg-gray-800 md:bg-transparent p-2 md:p-0 z-10 rounded-md md:rounded-none shadow-lg md:shadow-none
          transition-all
        `}
      >
        <ul className="flex flex-col md:flex-row gap-2 md:gap-4 list-style-none w-full md:w-auto overflow-x-auto md:overflow-visible">
          {navItems.map(({ link }, i) => (
            <NavItem key={i} index={i} delay={0.8} onClick={() => setNavbarCollapsed(false)}>
              <CMSLink
                {...link}
                appearance="link"
                className="text-[0.75rem] md:text-[1rem] lg:text-[1.1rem] p-1 md:p-2 text-white md:text-inherit hover:text-accent whitespace-nowrap overflow-hidden text-ellipsis max-w-[120px] md:max-w-[180px]"
              />
            </NavItem>
          ))}
        </ul>
        {/* Íconos sociales solo en menú, en móvil y desktop */}
        <div className="flex gap-2 md:gap-3 mt-2 md:mt-0 md:ml-4">
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="text-white md:text-inherit hover:text-accent p-1 md:p-2"
          >
            <Instagram className="w-5 h-5" />
          </a>
          <a
            href="https://tiktok.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="TikTok"
            className="text-white md:text-inherit hover:text-accent p-1 md:p-2"
          >
            <Video className="w-5 h-5" />
          </a>
          <a
            href="https://twitter.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Twitter"
            className="text-white md:text-inherit hover:text-accent p-1 md:p-2"
          >
            <Twitter className="w-5 h-5" />
          </a>
        </div>
      </nav>
    </motion.header>
  )
}