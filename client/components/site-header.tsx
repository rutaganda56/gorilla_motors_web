'use client'

import { ArrowUpRight, Menu, X } from 'lucide-react'
import Image from 'next/image'
import { type FocusEvent, type PointerEvent, useEffect, useState } from 'react'
import { navigation } from '@/lib/site-content'

type IndicatorBox = { left: number; width: number; visible: boolean }

const hiddenIndicator: IndicatorBox = { left: 0, width: 0, visible: false }

const desktopLinkClass =
  'relative z-10 block rounded-sm px-2 py-2 transition-colors hover:text-primary focus-visible:text-primary xl:px-3'

const mobileLinkClass =
  'group flex items-center justify-between py-4 text-base font-medium transition-colors hover:text-primary focus-visible:text-primary'

export function SiteHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [indicator, setIndicator] = useState<IndicatorBox>(hiddenIndicator)

  useEffect(() => {
    const updateScrolledState = () => setIsScrolled(window.scrollY > 16)
    updateScrolledState()
    window.addEventListener('scroll', updateScrolledState, { passive: true })
    return () => window.removeEventListener('scroll', updateScrolledState)
  }, [])

  useEffect(() => {
    if (!isMenuOpen) return
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsMenuOpen(false)
    }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [isMenuOpen])

  const closeMenu = () => setIsMenuOpen(false)

  const showIndicatorOn = (item: HTMLLIElement) =>
    setIndicator({ left: item.offsetLeft, width: item.offsetWidth, visible: true })

  const hideIndicator = () => setIndicator(hiddenIndicator)

  const hideIndicatorWhenFocusLeaves = (event: FocusEvent<HTMLElement>) => {
    const nextFocus = event.relatedTarget
    if (!(nextFocus instanceof Node) || !event.currentTarget.contains(nextFocus)) hideIndicator()
  }

  return (
    <header
      className={`sticky top-0 z-50 transition-[padding] duration-300 ${
        isScrolled ? 'px-3 pt-3 sm:px-6' : 'border-b border-border bg-background/95 backdrop-blur-md'
      }`}
    >
      <div
        className={`mx-auto grid grid-cols-[1fr_auto] items-center transition-[height,max-width,padding,background-color,box-shadow] duration-300 lg:grid-cols-[1fr_auto_1fr] ${
          isScrolled
            ? 'h-14 max-w-6xl rounded-2xl border border-border bg-background/95 px-4 shadow-lg shadow-black/10 backdrop-blur-md lg:px-6'
            : 'h-16 max-w-7xl px-5 lg:px-8'
        }`}
      >
        <a
          href="#top"
          onClick={closeMenu}
          className="flex w-fit items-center gap-2 font-display text-base font-extrabold tracking-tight uppercase transition-opacity hover:opacity-75"
        >
          <Image
            src="/images/gorilla-motors-mark.png"
            alt=""
            width={36}
            height={36}
            priority
            className="size-8 shrink-0 object-contain"
          />
          <span>
            Gorilla <span className="text-primary">Motors</span>
          </span>
        </a>

        <nav
          aria-label="Primary"
          className="relative hidden justify-self-center lg:block"
          onPointerLeave={hideIndicator}
          onBlur={hideIndicatorWhenFocusLeaves}
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 rounded-sm bg-primary/10 transition-[left,width,opacity] duration-300 ease-out motion-reduce:transition-none"
            style={{ left: indicator.left, width: indicator.width, opacity: indicator.visible ? 1 : 0 }}
          />
          <ul className="flex items-center gap-0.5 text-sm font-medium xl:gap-1">
            {navigation.filter((item) => item.href !== '#contact').map((item) => (
              <li
                key={item.href}
                onPointerEnter={(event: PointerEvent<HTMLLIElement>) => showIndicatorOn(event.currentTarget)}
                onFocus={(event: FocusEvent<HTMLLIElement>) => showIndicatorOn(event.currentTarget)}
              >
                <a href={item.href} className={desktopLinkClass}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center justify-self-end gap-2 sm:gap-3">
          <a
            href="#contact"
            onClick={closeMenu}
            className="hidden h-10 items-center justify-center rounded-sm bg-primary px-4 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 sm:inline-flex"
          >
            Contact us
          </a>
          <button
            type="button"
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setIsMenuOpen((isOpen) => !isOpen)}
            className="inline-flex size-10 items-center justify-center rounded-sm transition-colors hover:bg-muted lg:hidden"
          >
            {isMenuOpen ? (
              <X aria-hidden="true" className="size-5 animate-in spin-in-90 duration-300 motion-reduce:animate-none" />
            ) : (
              <Menu aria-hidden="true" className="size-5 animate-in fade-in duration-300 motion-reduce:animate-none" />
            )}
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile"
          className={`animate-in fade-in slide-in-from-top-2 bg-background duration-300 motion-reduce:animate-none lg:hidden ${
            isScrolled ? 'mt-2 overflow-hidden rounded-2xl border border-border shadow-lg shadow-black/10' : 'border-t border-border'
          }`}
        >
          <ul className="mx-auto flex max-w-7xl flex-col px-5">
            {navigation.map((item, index) => (
              <li
                key={item.href}
                className="animate-in fade-in slide-in-from-left-2 border-b border-border duration-300 fill-mode-both last:border-b-0 motion-reduce:animate-none"
                style={{ animationDelay: `${index * 45}ms` }}
              >
                <a href={item.href} onClick={closeMenu} className={mobileLinkClass}>
                  {item.label}
                  <ArrowUpRight
                    aria-hidden="true"
                    className="size-4 text-muted-foreground transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary motion-reduce:transition-none"
                  />
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  )
}
