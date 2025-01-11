'use client'
import React from 'react'
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { X } from 'lucide-react'

export default function DiscardEventDialog({ onDiscard }) {
  const [open, setOpen] = useState(false)

  const handleDiscard = () => {
    onDiscard()
    setOpen(false)
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button
          variant='ghost'
          size='icon'
          style={{
            height: '2rem',
            width: '2rem',
            padding: '1rem',
            position: 'absolute',
            top: '6rem',
            right: '2rem',
          }}
        >
          <X style={{ height: '2rem', width: '2rem' }} />
          <span className='sr-only'>Close</span>
        </Button>
      </DialogTrigger>
      <DialogContent className='font-sans'>
        <DialogHeader>
          <DialogTitle>Discard Event?</DialogTitle>
          <DialogDescription>
            Are you sure you want to discard this event? This action cannot be
            undone.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <Button variant='outline' onClick={() => setOpen(false)}>
            Cancel
          </Button>
          <Button variant='destructive' onClick={handleDiscard}>
            Discard
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
