import { useState, useEffect, useRef } from 'react'
import { Input, Card, List, Tag, Typography, Space } from 'antd'
import { SearchOutlined } from '@ant-design/icons'
import axios from 'axios'

const { Title, Text } = Typography

function SkillSearch() {
  const [searchTerm, setSearchTerm] = useState('')
  const [skills, setSkills] = useState([])
  const [loading, setLoading] = useState(false)
  const abortControllerRef = useRef(null)
  const debounceTimerRef = useRef(null)
  const latestSearchTermRef = useRef('')

  useEffect(() => {
    // Update the ref to track the latest search term
    latestSearchTermRef.current = searchTerm

    // Clear any existing debounce timer
    if (debounceTimerRef.current) {
      clearTimeout(debounceTimerRef.current)
    }

    // Cancel any pending API request
    if (abortControllerRef.current) {
      abortControllerRef.current.abort()
    }

    if (searchTerm.length > 2) {
      // Debounce the API call
      debounceTimerRef.current = setTimeout(() => {
        // Create a new AbortController for this request
        const abortController = new AbortController()
        abortControllerRef.current = abortController

        // Capture the current search term to check against response
        const currentSearchTerm = latestSearchTermRef.current

        // Only proceed if the search term hasn't changed during debounce
        if (currentSearchTerm.length > 2 && currentSearchTerm === latestSearchTermRef.current) {
          setLoading(true)

          // Simulating API call with delay
          setTimeout(() => {
            // Double-check the search term hasn't changed
            if (currentSearchTerm !== latestSearchTermRef.current) {
              return
            }

            axios
              .get(`http://localhost:8001/skills?q=${currentSearchTerm}`, {
                signal: abortController.signal,
              })
              .then(response => {
                // Only update state if this request hasn't been aborted
                // and the search term still matches
                if (
                  !abortController.signal.aborted &&
                  currentSearchTerm === latestSearchTermRef.current
                ) {
                  setSkills(response.data)
                  setLoading(false)
                }
              })
              .catch(error => {
                // Ignore abort errors (they're expected when canceling requests)
                if (
                  error.name !== 'CanceledError' &&
                  error.name !== 'AbortError' &&
                  error.code !== 'ERR_CANCELED'
                ) {
                  // eslint-disable-next-line no-console
                  console.error('Error fetching skills:', error)
                }
                // Only update loading state if this request wasn't aborted
                if (
                  !abortController.signal.aborted &&
                  currentSearchTerm === latestSearchTermRef.current
                ) {
                  setLoading(false)
                }
              })
          }, 500)
        }
      }, 300) // 300ms debounce delay
    } else {
      setSkills([])
      setLoading(false)
    }

    // Cleanup function
    return () => {
      if (debounceTimerRef.current) {
        clearTimeout(debounceTimerRef.current)
      }
      if (abortControllerRef.current) {
        abortControllerRef.current.abort()
      }
    }
  }, [searchTerm])

  const handleSearch = e => {
    setSearchTerm(e.target.value)
  }

  return (
    <div>
      <Title level={2}>Skill Search</Title>
      <Space orientation="vertical" style={{ width: '100%' }} size="large">
        <Input
          size="large"
          placeholder="Search for skills (e.g., JavaScript, Project Management)"
          prefix={<SearchOutlined />}
          onChange={handleSearch}
          value={searchTerm}
        />

        {loading && <Text type="secondary">Searching...</Text>}
        <Card>
          <List
            dataSource={skills}
            locale={{ emptyText: 'Start typing to search for skills' }}
            renderItem={skill => (
              <List.Item>
                <List.Item.Meta
                  title={skill.name}
                  description={
                    <Space>
                      <Tag color="blue">{skill.category}</Tag>
                      <Text type="secondary">{skill.description}</Text>
                    </Space>
                  }
                />
              </List.Item>
            )}
          />
        </Card>
      </Space>
    </div>
  )
}

export default SkillSearch
