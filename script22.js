function getClassByRate(vote) {
    const rate = parseFloat(vote)
    
    if (rate >= 7.0) {
        return 'movie_average--green'
    } else if (rate >= 5.0) {
        return 'movie_average--orange'
    } else {
        return 'movie_average--red'
    }
}

function initMovieRatings() {
    const ratingElements = document.querySelectorAll('.movie_average')
    
    ratingElements.forEach(element => {
        const ratingValue = element.textContent.trim()
        const newClass = getClassByRate(ratingValue)
        
        element.classList.remove('movie_average--green', 'movie_average--orange', 'movie_average--red')
        element.classList.add(newClass)
    })
}

const searchForm = document.querySelector('form')
const searchInput = document.querySelector('.header-search')
const moviesContainer = document.querySelector('.movies')

const mainContentContainer = document.querySelector('.container:nth-child(2)')
const movieCards = document.querySelectorAll('.movie')

function removeStatusMessage() {
    const statusMessage = document.getElementById('status-message')
    if (statusMessage) {
        statusMessage.remove()
    }
}

function showAllMoviesWithMessage() {
    removeStatusMessage()

    movieCards.forEach(movie => {
        movie.style.display = 'block'
        movie.classList.remove('movie-found')
    })

    const message = document.createElement('p')
    message.id = 'status-message'
    message.textContent = "Ось всі поки що наявні фільми, оберіть будь ласка з них"
    message.style.textAlign = 'center'
    message.style.color = '#ffffff'
    message.style.width = '100%'
    message.style.marginBottom = '20px'
    message.style.fontSize = '1.1em'
    
    mainContentContainer.insertBefore(message, moviesContainer)
}

searchForm.addEventListener('submit', (e) => {
    e.preventDefault()
    
    const keyword = searchInput.value.trim().toLowerCase()
    
    if (keyword === '') {
        showAllMoviesWithMessage()
        searchInput.value = ''
        return
    }
    
    let foundCount = 0
    removeStatusMessage()
    
    movieCards.forEach(movie => {
        const titleElement = movie.querySelector('.movie_title')
        const movieTitle = titleElement.textContent.toLowerCase()
        
        if (movieTitle.includes(keyword)) {
            movie.style.display = 'block'
            foundCount++
            movie.classList.add('movie-found')
        } else {
            movie.style.display = 'none'
            movie.classList.remove('movie-found')
        }
    })

    if (foundCount === 0) {
        const message = document.createElement('p')
        message.id = 'status-message'
        message.textContent = `На жаль, фільмів за запитом "${searchInput.value.trim()}" не знайдено.`
        message.style.textAlign = 'center'
        message.style.color = '#ffffff'
        message.style.width = '100%'
        message.style.marginTop = '20px'
        message.style.fontSize = '1.1em'
        
        mainContentContainer.insertBefore(message, moviesContainer)
    }
    
    searchInput.value = ''
})

searchInput.addEventListener('input', () => {
    if (searchInput.value.trim() === '') {
        showAllMoviesWithMessage()
    }
})

document.addEventListener('DOMContentLoaded', () => {
    initMovieRatings()
})