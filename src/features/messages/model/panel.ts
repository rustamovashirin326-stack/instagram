import { useSyncExternalStore } from 'react'
import type { ChatPeer } from './types'

type PanelState = {
  open: boolean
  startPeer: ChatPeer | null
}

let state: PanelState = { open: false, startPeer: null }
let listeners = new Set<() => void>()

const notify = () => listeners.forEach((l) => l())

const subscribe = (listener: () => void) => {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

export const messagesPanel = {
  open() {
    state = { open: true, startPeer: null }
    notify()
  },

  openWithPeer(peer: ChatPeer) {
    state = { open: true, startPeer: peer }
    notify()
  },

  close() {
    state = { open: false, startPeer: null }
    notify()
  },

  getState() {
    return state
  },
}

export const useMessagesPanel = () =>
  useSyncExternalStore(subscribe, () => state, () => state)
