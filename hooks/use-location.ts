"use client"

import { useState, useEffect } from "react"

export interface Coordinates {
  latitude: number
  longitude: number
}

interface LocationState {
  coordinates: Coordinates | null
  loading: boolean
  error: string | null
  cityName: string | null
}

export function useLocation() {
  const [state, setState] = useState<LocationState>({
    coordinates: null,
    loading: true,
    error: null,
    cityName: null,
  })

  useEffect(() => {
    if (!navigator.geolocation) {
      setState({
        coordinates: null,
        loading: false,
        error: "Geolocation is not supported by your browser",
        cityName: null,
      })
      return
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const coords = {
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        }
        
        // Reverse geocode to get city name
        try {
          const response = await fetch(
            `https://nominatim.openstreetmap.org/reverse?lat=${coords.latitude}&lon=${coords.longitude}&format=json`
          )
          const data = await response.json()
          const city = data.address?.city || data.address?.town || data.address?.village || data.address?.municipality || "your area"
          
          setState({
            coordinates: coords,
            loading: false,
            error: null,
            cityName: city,
          })
        } catch {
          setState({
            coordinates: coords,
            loading: false,
            error: null,
            cityName: "your area",
          })
        }
      },
      (error) => {
        setState({
          coordinates: null,
          loading: false,
          error: error.message,
          cityName: null,
        })
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 300000, // 5 minutes
      }
    )
  }, [])

  return state
}

// Calculate distance between two coordinates using Haversine formula
export function calculateDistance(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
): number {
  const R = 6371 // Earth's radius in km
  const dLat = toRad(lat2 - lat1)
  const dLon = toRad(lon2 - lon1)
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) * Math.sin(dLon / 2)
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
  return R * c
}

function toRad(deg: number): number {
  return deg * (Math.PI / 180)
}

export function formatDistance(km: number): string {
  if (km < 1) {
    return `${Math.round(km * 1000)}m`
  }
  return `${km.toFixed(1)}km`
}
