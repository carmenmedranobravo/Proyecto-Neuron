const news = [
    { imagen: 'media/News-1', title: 'The Ultimate Guide to Digital Transformation for Small...', description: 'Embracing digital transformation is essential for small businesses seeking growth and resilience...' },
    { imagen: 'media/News-2', title: 'Why Cloud Solutions Are the Backbone of Modern Enterprises', description: 'Cloud technologies offer flexibility, security, and scalability for all types of organizations. Learn how cloud solutions...' },
    { imagen: 'media/News-3', title: 'Automate to Innovate: How Workflow Automation Boosts...', description: 'Implementing workflow automation helps eliminate repetitive tasks and human error. Explore key automation tools and...' },
    { imagen: 'media/News-4', title: 'Data-Driven Decisions: Leveraging Analytics in Your Compan', description: 'Transform your business with data-driven insights that guide smarter decision-making. See how adopting analytics...' },
    { imagen: 'media/News-5', title: 'Cybersecurity Essentials Every Business Should Know', description: 'Protecting your digital assets is critical in a connected world. Uncover the most important cybersecurity practices...' },
    { imagen: 'media/News-6', title: 'Remote Work Revolution: Tools and Tips for Seamless...', description: 'IRemote work is here to stay, and with the right tools, your team can thrive from anywhere.' },
    { imagen: 'media/News-7', title: 'From Paper to Pixel: Digitizing Your Business Processes', description: 'Transitioning from manual to digital processes reduces errors and accelerates workflows.' },
    { imagen: 'media/News-8', title: 'Customer Experience in the Digital Age: Best Practices to Stand Out', description: 'Digital tools allow you to personalize and enhance customer interactions. Learn how to deliver outstanding...' },
    { imagen: 'media/News-9', title: 'Overcoming the Challenges of Digital Adoption in Traditional...', description: 'Adopting new technologies can be daunting for established industries. Explore practical solutions for managing resistance...' }
]

const postsContent = document.getElementById('post-grid')

news.forEach((element) => {
    let postCard = document.createElement('li')
    postCard.classList.add('posts__card')
    postCard.innerHTML = `
    <div class="posts__image">
        <picture>
            <source srcset="${element.imagen}.avif" type="image/avif">
            <source srcset="media/${element.imagen}.webp" type="image/webp">
            <img class="img-radius" src="media/${element.imagen}.jpg" alt="Abstract swirl in black and white">
        </picture>
    </div>
    <h3 class="heading-h4">${element.title}</h3>
    <p>${element.description}</p>
    <a href="#">Read more</a>`

    postsContent.appendChild(postCard)
})

