'use client'

// Content substitutes: Replaces original HeaderNav.tsx with simplified responsive design, text ellipsis, and social icons
import React, { useState, useEffect } from 'react'
import type { Header as HeaderType } from '@/payload-types'
import { CMSLink } from '@/components/Link'
import Link from 'next/link'
import Image from 'next/image';

import { Facebook, X } from 'lucide-react'
import { FaTiktok } from "react-icons/fa"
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

const NavItem = ({ children, index, delay }: NavItemProps) => {
  return (
    <motion.li
      className="group text-center" // Added text-center to center the text within the li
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
      {/* Logo and hamburger button container */}
      <div className="flex items-center">
        <Link href="/" aria-label="Home">
          <Image src="/logo.png" alt="Logo" width={100} height={48} className="object-contain" />
        </Link>

        {/* Botón hamburguesa solo en móvil */}
        <button
          onClick={() => setNavbarCollapsed((prev) => !prev)}
          className="md:hidden text-white text-2xl focus:outline-none p-2 bg-transparent border-none ml-2"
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
        <ul className="flex flex-col md:flex-row gap-2 md:gap-4 list-style-none w-full md:w-auto overflow-x-auto md:overflow-visible ml-0 md:ml-4">
          {navItems.map(({ link }, i) => (
            <NavItem key={i} index={i} delay={0.8} onClick={() => setNavbarCollapsed(false)}>
              <CMSLink
                {...link}
                appearance="link"
                className="text-[0.75rem] md:text-[1rem] lg:text-[1.1rem] p-1 md:p-2 text-white md:text-inherit hover:text-accent whitespace-normal text-center" // Added text-center
              />
            </NavItem>
          ))}
        </ul>
        {/* Íconos sociales solo en menú, en móvil y desktop */}
        <div className="flex gap-2 md:gap-3 mt-2 md:mt-0 md:ml-4">
          <a
            href="https://www.tiktok.com/@avaluarlacorrupci?_t=ZS-8yby3gZknje&_r=1"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="TikTok"
            className="text-white md:text-inherit hover:text-accent p-1 md:p-2"
          >
            <FaTiktok className="w-5 h-5" />
          </a>
          <a
            href="https://www.facebook.com/profile.php?id=61578839444432&mibextid=wwXIfr&rdid=bvrPBDGuRLZkANGA&share_url=https%3A%2F%2Fwww.facebook.com%2Fshare%2F1BoZjxrNiY%2F%3Fmibextid%3DwwXIfr#"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Facebook"
            className="text-white md:text-inherit hover:text-accent p-1 md:p-2"
          >
            <Facebook className="w-5 h-5" />
          </a>
          <a
            href="https://x.com/Evaluarlac88710"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="X"
            className="text-white md:text-inherit hover:text-accent p-1 md:p-2"
          >
            <X className="w-5 h-5" />
          </a>
        </div>
      </nav>
    </motion.header>
  )
}