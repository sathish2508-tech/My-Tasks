import {Component} from 'react'
import {v4 as uuidv4} from 'uuid'

import './App.css'

const tagsList = [
  {
    optionId: 'HEALTH',
    displayText: 'Health',
  },
  {
    optionId: 'EDUCATION',
    displayText: 'Education',
  },
  {
    optionId: 'ENTERTAINMENT',
    displayText: 'Entertainment',
  },
  {
    optionId: 'SPORTS',
    displayText: 'Sports',
  },
  {
    optionId: 'TRAVEL',
    displayText: 'Travel',
  },
  {
    optionId: 'OTHERS',
    displayText: 'Others',
  },
]

class App extends Component {
  state = {
    taskInput: '',
    selectedTag: tagsList[0].optionId,
    activeTag: '',
    tasksList: [],
  }

  onChangeTask = event => {
    this.setState({
      taskInput: event.target.value,
    })
  }

  onChangeTag = event => {
    this.setState({
      selectedTag: event.target.value,
    })
  }

  onAddTask = event => {
    event.preventDefault()

    const {taskInput, selectedTag} = this.state

    if (taskInput.trim() === '' || selectedTag === '') {
      return
    }

    const selectedTagObject = tagsList.find(
      eachTag => eachTag.optionId === selectedTag,
    )

    const newTask = {
      id: uuidv4(),
      task: taskInput,
      tag: selectedTagObject.displayText,
      tagId: selectedTagObject.optionId,
    }

    this.setState(prevState => ({
      tasksList: [...prevState.tasksList, newTask],
      taskInput: '',
      selectedTag: tagsList[0].optionId,
    }))
  }

  onClickTag = tagId => {
    this.setState(prevState => {
      if (prevState.activeTag === tagId) {
        return {
          activeTag: '',
        }
      }

      return {
        activeTag: tagId,
      }
    })
  }

  getFilteredTasks = () => {
    const {tasksList, activeTag} = this.state

    if (activeTag === '') {
      return tasksList
    }

    return tasksList.filter(eachTask => eachTask.tagId === activeTag)
  }

  render() {
    const {taskInput, selectedTag, activeTag} = this.state
    const filteredTasks = this.getFilteredTasks()

    return (
      <div className="app-container">
        <div className="content-container">
          <div className="create-task-container">
            <h1 className="create-task-heading">Create a task!</h1>

            <form className="task-form" onSubmit={this.onAddTask}>
              <label htmlFor="taskInput" className="label">
                Task
              </label>

              <input
                id="taskInput"
                type="text"
                placeholder="Enter the task here"
                className="task-input"
                value={taskInput}
                onChange={this.onChangeTask}
              />

              <label htmlFor="tagSelect" className="label">
                Tags
              </label>

              <select
                id="tagSelect"
                className="tag-select"
                value={selectedTag}
                onChange={this.onChangeTag}
              >
                {tagsList.map(eachTag => (
                  <option key={eachTag.optionId} value={eachTag.optionId}>
                    {eachTag.displayText}
                  </option>
                ))}
              </select>

              <button type="submit" className="add-task-button">
                Add Task
              </button>
            </form>
          </div>

          <div className="tasks-container">
            <h1 className="tags-heading">Tags</h1>

            <ul className="tags-list">
              {tagsList.map(eachTag => {
                const isActive = activeTag === eachTag.optionId

                return (
                  <li key={eachTag.optionId}>
                    <button
                      type="button"
                      className={`tag-button ${isActive ? 'active-tag' : ''}`}
                      onClick={() => this.onClickTag(eachTag.optionId)}
                    >
                      {eachTag.displayText}
                    </button>
                  </li>
                )
              })}
            </ul>

            <h1 className="tasks-heading">Tasks</h1>

            {filteredTasks.length === 0 ? (
              <p className="no-tasks-text">No Tasks Added Yet</p>
            ) : (
              <ul className="tasks-list">
                {filteredTasks.map(eachTask => (
                  <li key={eachTask.id} id={eachTask.id} className="task-item">
                    <p className="task-name">{eachTask.task}</p>

                    <p className="task-tag">{eachTask.tag}</p>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    )
  }
}

export default App
