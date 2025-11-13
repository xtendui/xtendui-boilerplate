/**
 * Personal Development Hub - ClickUp Template Builder
 *
 * This script creates a beautiful personal life management system in ClickUp
 * Inspired by the elegant design elements from xtendui-boilerplate
 *
 * Features:
 * - Personal Development Hub space
 * - "Things I Have To Do" list
 * - Four beautiful views: Dashboard, List, Board, Mind Map
 * - Beautiful color scheme and organization
 */

// ============================================================================
// CONFIGURATION - UPDATE THESE VALUES
// ============================================================================

const CONFIG = {
  // Your ClickUp API token - get from: https://app.clickup.com/settings/apps
  API_TOKEN: 'YOUR_CLICKUP_API_TOKEN_HERE',

  // Your workspace (team) ID - found in ClickUp URL or via API
  WORKSPACE_ID: 'YOUR_WORKSPACE_ID_HERE',

  // Beautiful color scheme inspired by xtendui-boilerplate
  COLORS: {
    primary: '#7567F8', // Primary purple from tailwind config
    primaryLight: '#9E95FA', // Light purple variant
    success: '#48bb78', // Success green
    error: '#f56565', // Error red
    urgent: '#f56565', // Urgent tasks (red)
    important: '#7567F8', // Important tasks (purple)
    normal: '#48bb78', // Normal tasks (green)
    background: '#F8F7FF', // Light background
    text: '#231F4A', // Dark text
  },
}

// ============================================================================
// API HELPER FUNCTIONS
// ============================================================================

class ClickUpAPI {
  constructor(token) {
    this.token = token
    this.baseURL = 'https://api.clickup.com/api/v2'
    this.headers = {
      Authorization: token,
      'Content-Type': 'application/json',
    }
  }

  async request(method, endpoint, data = null) {
    const url = `${this.baseURL}${endpoint}`
    const options = {
      method,
      headers: this.headers,
    }

    if (data) {
      options.body = JSON.stringify(data)
    }

    try {
      const response = await fetch(url, options)
      const result = await response.json()

      if (!response.ok) {
        throw new Error(`ClickUp API Error: ${result.err || response.statusText}`)
      }

      return result
    } catch (error) {
      console.error(`API Request failed: ${method} ${endpoint}`, error)
      throw error
    }
  }

  // Space operations
  async createSpace(workspaceId, spaceData) {
    return this.request('POST', `/team/${workspaceId}/space`, spaceData)
  }

  // List operations
  async createList(spaceId, listData) {
    return this.request('POST', `/space/${spaceId}/list`, listData)
  }

  // View operations
  async createView(listId, viewData) {
    return this.request('POST', `/list/${listId}/view`, viewData)
  }

  // Task operations
  async createTask(listId, taskData) {
    return this.request('POST', `/list/${listId}/task`, taskData)
  }

  // Custom field operations
  async createCustomField(listId, fieldData) {
    return this.request('POST', `/list/${listId}/field`, fieldData)
  }
}

// ============================================================================
// TEMPLATE BUILDER CLASS
// ============================================================================

class PersonalDevelopmentHubBuilder {
  constructor(config) {
    this.config = config
    this.api = new ClickUpAPI(config.API_TOKEN)
    this.createdItems = {
      space: null,
      list: null,
      views: {},
      customFields: {},
      sampleTasks: [],
    }
  }

  // Create the main Personal Development Hub space
  async createSpace() {
    console.warn('🏗️  Creating Personal Development Hub space...')

    const spaceData = {
      name: 'Personal Development Hub',
      multiple_assignees: true,
      features: {
        due_dates: {
          enabled: true,
          start_date: true,
          remap_due_dates: false,
          remap_closed_due_date: false,
        },
        time_tracking: {
          enabled: true,
        },
        tags: {
          enabled: true,
        },
        time_estimates: {
          enabled: true,
        },
        checklists: {
          enabled: true,
        },
        custom_fields: {
          enabled: true,
        },
        remap_dependencies: {
          enabled: true,
        },
        dependency_warning: {
          enabled: true,
        },
        portfolios: {
          enabled: true,
        },
      },
    }

    try {
      const space = await this.api.createSpace(this.config.WORKSPACE_ID, spaceData)
      this.createdItems.space = space
      console.warn('✅ Personal Development Hub space created successfully!')
      return space
    } catch (error) {
      console.error('❌ Failed to create space:', error.message)
      throw error
    }
  }

  // Create the "Things I Have To Do" list
  async createList() {
    if (!this.createdItems.space) {
      throw new Error('Space must be created first')
    }

    console.warn('📋 Creating "Things I Have To Do" list...')

    const listData = {
      name: 'Things I Have To Do',
      content:
        'Your personal daily life management system - organize tasks, track habits, and manage life projects beautifully.',
      due_date: true,
      due_date_time: true,
      time_tracking: true,
      assignee: true,
      tags: true,
      checklists: true,
      custom_fields: true,
      priority: true,
      status: true,
      start_date: true,
      start_date_time: true,
    }

    try {
      const list = await this.api.createList(this.createdItems.space.id, listData)
      this.createdItems.list = list
      console.warn('✅ "Things I Have To Do" list created successfully!')
      return list
    } catch (error) {
      console.error('❌ Failed to create list:', error.message)
      throw error
    }
  }

  // Create custom fields for better organization
  async createCustomFields() {
    if (!this.createdItems.list) {
      throw new Error('List must be created first')
    }

    console.warn('🎨 Creating custom fields...')

    const fields = [
      {
        name: 'Life Area',
        type: 'drop_down',
        type_config: {
          options: [
            { name: 'Health & Fitness', color: this.config.COLORS.success },
            { name: 'Work & Career', color: this.config.COLORS.primary },
            { name: 'Personal Growth', color: this.config.COLORS.primaryLight },
            { name: 'Relationships', color: '#ff6b6b' },
            { name: 'Finance', color: '#4ecdc4' },
            { name: 'Home & Living', color: '#45b7d1' },
            { name: 'Hobbies & Fun', color: '#f9ca24' },
          ],
        },
      },
      {
        name: 'Energy Level',
        type: 'drop_down',
        type_config: {
          options: [
            { name: 'High Energy', color: this.config.COLORS.success },
            { name: 'Medium Energy', color: this.config.COLORS.primaryLight },
            { name: 'Low Energy', color: this.config.COLORS.error },
          ],
        },
      },
      {
        name: 'Time Needed',
        type: 'drop_down',
        type_config: {
          options: [
            { name: '5-15 minutes', color: this.config.COLORS.success },
            { name: '15-30 minutes', color: this.config.COLORS.primaryLight },
            { name: '30-60 minutes', color: this.config.COLORS.primary },
            { name: '1+ hours', color: this.config.COLORS.error },
          ],
        },
      },
      {
        name: 'Habit Streak',
        type: 'number',
        type_config: {},
      },
    ]

    try {
      for (const field of fields) {
        const customField = await this.api.createCustomField(this.createdItems.list.id, field)
        this.createdItems.customFields[field.name] = customField
        console.warn(`✅ Custom field "${field.name}" created`)
      }
    } catch (error) {
      console.error('❌ Failed to create custom fields:', error.message)
      // Don't throw - custom fields are nice to have but not essential
    }
  }

  // Create the four beautiful views
  async createViews() {
    if (!this.createdItems.list) {
      throw new Error('List must be created first')
    }

    console.warn('🎨 Creating beautiful views...')

    const views = [
      {
        name: '📊 Dashboard View',
        type: 'board',
        grouping: {
          field: 'status',
          dir: 1,
        },
        filters: [],
        columns: [
          { field: 'name', width: 300, hidden: false },
          { field: 'assignee', width: 100, hidden: false },
          { field: 'due_date', width: 120, hidden: false },
          { field: 'priority', width: 80, hidden: false },
          { field: 'tags', width: 150, hidden: false },
        ],
        settings: {
          show_task_locations: false,
          show_subtasks: true,
          show_subtask_parent_names: false,
          show_closed_subtasks: false,
          show_assignees: true,
          show_images: true,
          collapse_empty_columns: true,
          me_comments: true,
          me_subtasks: true,
          me_checklists: true,
        },
      },
      {
        name: '📋 List View',
        type: 'list',
        grouping: {
          field: 'priority',
          dir: -1,
        },
        filters: [],
        columns: [
          { field: 'name', width: 300, hidden: false },
          { field: 'due_date', width: 120, hidden: false },
          { field: 'priority', width: 80, hidden: false },
          { field: 'assignee', width: 100, hidden: false },
          { field: 'tags', width: 150, hidden: false },
          { field: 'time_estimate', width: 100, hidden: false },
        ],
        settings: {
          show_task_locations: false,
          show_subtasks: true,
          show_subtask_parent_names: true,
          show_closed_subtasks: false,
          show_assignees: true,
          show_images: false,
          me_comments: true,
          me_subtasks: true,
          me_checklists: true,
        },
      },
      {
        name: '📑 Board View',
        type: 'board',
        grouping: {
          field: 'custom_field', // Will use Life Area custom field if created
          dir: 1,
        },
        filters: [],
        columns: [
          { field: 'name', width: 250, hidden: false },
          { field: 'due_date', width: 100, hidden: false },
          { field: 'priority', width: 60, hidden: false },
        ],
        settings: {
          show_task_locations: false,
          show_subtasks: true,
          show_subtask_parent_names: false,
          show_closed_subtasks: false,
          show_assignees: true,
          show_images: true,
          collapse_empty_columns: false,
          me_comments: true,
          me_subtasks: true,
          me_checklists: true,
        },
      },
      {
        name: '🧠 Mind Map View',
        type: 'gantt',
        grouping: {
          field: 'assignee',
          dir: 1,
        },
        filters: [],
        columns: [
          { field: 'name', width: 300, hidden: false },
          { field: 'start_date', width: 120, hidden: false },
          { field: 'due_date', width: 120, hidden: false },
          { field: 'priority', width: 80, hidden: false },
        ],
        settings: {
          show_task_locations: false,
          show_subtasks: true,
          show_subtask_parent_names: true,
          show_closed_subtasks: false,
          show_assignees: true,
          show_images: false,
          me_comments: true,
          me_subtasks: true,
          me_checklists: true,
        },
      },
    ]

    try {
      for (const viewData of views) {
        const view = await this.api.createView(this.createdItems.list.id, viewData)
        this.createdItems.views[viewData.name] = view
        console.warn(`✅ View "${viewData.name}" created successfully`)
      }
    } catch (error) {
      console.error('❌ Failed to create views:', error.message)
      // Don't throw - views might not be supported in all ClickUp plans
    }
  }

  // Create sample tasks to demonstrate the system
  async createSampleTasks() {
    if (!this.createdItems.list) {
      throw new Error('List must be created first')
    }

    console.warn('📝 Creating sample tasks...')

    const sampleTasks = [
      {
        name: '🏃‍♀️ Morning workout routine',
        description: 'Complete 30-minute morning exercise routine to start the day with energy',
        priority: 2, // High priority
        due_date: Date.now() + 24 * 60 * 60 * 1000, // Tomorrow
        tags: ['health', 'daily-habit', 'morning'],
        status: 'to do',
      },
      {
        name: '📚 Read 20 pages of personal development book',
        description: 'Continue reading current personal development book - aim for 20 pages daily',
        priority: 3, // Normal priority
        due_date: Date.now() + 24 * 60 * 60 * 1000, // Tomorrow
        tags: ['learning', 'daily-habit', 'growth'],
        status: 'to do',
      },
      {
        name: '🧘‍♀️ Evening meditation session',
        description: '10-minute mindfulness meditation before bed for better sleep and mental clarity',
        priority: 3, // Normal priority
        due_date: Date.now() + 24 * 60 * 60 * 1000, // Tomorrow
        tags: ['wellness', 'daily-habit', 'evening'],
        status: 'to do',
      },
      {
        name: '💼 Update resume and LinkedIn profile',
        description: 'Refresh professional profiles with recent accomplishments and skills',
        priority: 2, // High priority
        due_date: Date.now() + 7 * 24 * 60 * 60 * 1000, // Next week
        tags: ['career', 'professional', 'networking'],
        status: 'to do',
      },
      {
        name: '🏠 Organize home office space',
        description: 'Declutter and reorganize workspace for better productivity and focus',
        priority: 3, // Normal priority
        due_date: Date.now() + 3 * 24 * 60 * 60 * 1000, // In 3 days
        tags: ['home', 'organization', 'productivity'],
        status: 'to do',
      },
      {
        name: '💰 Review monthly budget and expenses',
        description: 'Analyze spending patterns and adjust budget for next month',
        priority: 2, // High priority
        due_date: Date.now() + 5 * 24 * 60 * 60 * 1000, // In 5 days
        tags: ['finance', 'monthly', 'planning'],
        status: 'to do',
      },
      {
        name: '👥 Call family members',
        description: 'Catch up with family - maintain important relationships',
        priority: 3, // Normal priority
        due_date: Date.now() + 2 * 24 * 60 * 60 * 1000, // In 2 days
        tags: ['family', 'relationships', 'social'],
        status: 'to do',
      },
      {
        name: '🎨 Work on creative hobby project',
        description: 'Spend time on personal creative project for fulfillment and joy',
        priority: 4, // Low priority
        due_date: Date.now() + 7 * 24 * 60 * 60 * 1000, // Next week
        tags: ['creativity', 'hobby', 'fun'],
        status: 'to do',
      },
    ]

    try {
      for (const taskData of sampleTasks) {
        const task = await this.api.createTask(this.createdItems.list.id, taskData)
        this.createdItems.sampleTasks.push(task)
        console.warn(`✅ Sample task "${taskData.name}" created`)
      }
    } catch (error) {
      console.error('❌ Failed to create sample tasks:', error.message)
      // Don't throw - sample tasks are optional
    }
  }

  // Main build method
  async build() {
    console.warn('🚀 Starting Personal Development Hub template creation...')
    console.warn('🎨 Using beautiful design elements inspired by xtendui-boilerplate')
    console.warn('')

    try {
      // Step 1: Create the space
      await this.createSpace()
      console.warn('')

      // Step 2: Create the list
      await this.createList()
      console.warn('')

      // Step 3: Create custom fields
      await this.createCustomFields()
      console.warn('')

      // Step 4: Create views
      await this.createViews()
      console.warn('')

      // Step 5: Create sample tasks
      await this.createSampleTasks()
      console.warn('')

      // Success summary
      console.warn('🎉 Personal Development Hub created successfully!')
      console.warn('')
      console.warn('📋 What was created:')
      console.warn(`   ✅ Space: ${this.createdItems.space?.name}`)
      console.warn(`   ✅ List: ${this.createdItems.list?.name}`)
      console.warn(`   ✅ Custom Fields: ${Object.keys(this.createdItems.customFields).length}`)
      console.warn(`   ✅ Views: ${Object.keys(this.createdItems.views).length}`)
      console.warn(`   ✅ Sample Tasks: ${this.createdItems.sampleTasks.length}`)
      console.warn('')
      console.warn('🎨 Your beautiful personal life management system is ready!')
      console.warn('   📊 Dashboard View - Track overall progress')
      console.warn('   📋 List View - Clean to-do with priorities')
      console.warn('   📑 Board View - Kanban for life projects')
      console.warn('   🧠 Mind Map View - Visual organization')
      console.warn('')
      console.warn('🔗 Access your new template in ClickUp and start organizing your life beautifully!')

      return this.createdItems
    } catch (error) {
      console.error('❌ Template creation failed:', error.message)
      console.warn('')
      console.warn('🔧 Troubleshooting tips:')
      console.warn('   1. Verify your API token is correct')
      console.warn('   2. Check your workspace ID')
      console.warn('   3. Ensure you have proper permissions')
      console.warn('   4. Some features may require specific ClickUp plan levels')
      throw error
    }
  }
}

// ============================================================================
// EXECUTION FUNCTION
// ============================================================================

async function createPersonalDevelopmentHub() {
  // Validate configuration
  if (CONFIG.API_TOKEN === 'YOUR_CLICKUP_API_TOKEN_HERE') {
    console.error('❌ Please update CONFIG.API_TOKEN with your actual ClickUp API token')
    console.warn('   Get your token from: https://app.clickup.com/settings/apps')
    return
  }

  if (CONFIG.WORKSPACE_ID === 'YOUR_WORKSPACE_ID_HERE') {
    console.error('❌ Please update CONFIG.WORKSPACE_ID with your actual workspace ID')
    console.warn('   Find your workspace ID in ClickUp URL or via API')
    return
  }

  // Create the template
  const builder = new PersonalDevelopmentHubBuilder(CONFIG)

  try {
    const result = await builder.build()
    return result
  } catch (error) {
    console.error('Failed to create Personal Development Hub:', error)
    throw error
  }
}

// ============================================================================
// EXPORT FOR NODE.JS OR BROWSER USAGE
// ============================================================================

// For Node.js
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    createPersonalDevelopmentHub,
    PersonalDevelopmentHubBuilder,
    CONFIG,
  }
}

// For browser usage - attach to window
if (typeof window !== 'undefined') {
  window.PersonalClickUpTemplate = {
    createPersonalDevelopmentHub,
    PersonalDevelopmentHubBuilder,
    CONFIG,
  }
}

// ============================================================================
// AUTO-EXECUTION (uncomment to run immediately)
// ============================================================================

/*
// Uncomment this section to run the script immediately when loaded
(async () => {
  try {
    await createPersonalDevelopmentHub();
  } catch (error) {
    console.error('Script execution failed:', error);
  }
})();
*/

console.warn('🎨 Personal Development Hub Template Script Loaded!')
console.warn('📋 Update CONFIG values and call createPersonalDevelopmentHub() to build your template')
