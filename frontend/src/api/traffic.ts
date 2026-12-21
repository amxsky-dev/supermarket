import api from './index'

export interface TrafficData {
  floor: number
  level: number
}

export interface TrafficResponse {
  aggregated: TrafficData[]
  totalSubmissions: number
  lastUpdatedAt: string | null
}

export const getStoreTraffic = (storeId: number): Promise<TrafficResponse> =>
  api.get(`/traffic/${storeId}`).then(res => res.data)

export const submitStoreTraffic = (storeId: number, floor: number, level: number): Promise<void> =>
  api.post('/traffic', { storeId, floor, level }).then(res => res.data)
