
// =========================================
// 1. REAL MOVIE DATA WITH MATCHING POSTERS
// =========================================

const posterBase = "https://image.tmdb.org/t/p/w500";

const movies = [
  {
    id: 1, title: "Dune: Part Two", year: 2024,
    genres: ["Sci-Fi", "Action"], rating: 8.5,
    trending: true, popular: false,
    image: posterBase + "/1pdfLvkbY9ohJlCjQH2CZjjYVvJ.jpg",
    colors: ["#3b2a1a", "#c27a2c"],
    director: "Denis Villeneuve", runtime: "2h 46m",
    cast: ["Timothée Chalamet", "Zendaya"],
    synopsis: "Paul Atreides joins Chani and the Fremen while seeking revenge against those who destroyed his family."
  },
  {
    id: 2, title: "Oppenheimer", year: 2023,
    genres: ["Drama", "Thriller"], rating: 8.3,
    trending: true, popular: false,
    image: posterBase + "/ptpr0kGAckfQkJeJIt8st5dglvd.jpg",
    colors: ["#25201c", "#b66a32"],
    director: "Christopher Nolan", runtime: "3h 00m",
    cast: ["Cillian Murphy", "Emily Blunt"],
    synopsis: "The story of J. Robert Oppenheimer and his role in developing the atomic bomb."
  },
  {
    id: 3, title: "Barbie", year: 2023,
    genres: ["Comedy", "Romance"], rating: 7.0,
    trending: true, popular: false,
    image: posterBase + "/iuFNMS8U5cb6xfzi51Dbkovj7vM.jpg",
    colors: ["#e85c9c", "#f5a9ca"],
    director: "Greta Gerwig", runtime: "1h 54m",
    cast: ["Margot Robbie", "Ryan Gosling"],
    synopsis: "Barbie leaves her perfect world and discovers the real world."
  },
  {
    id: 4, title: "Top Gun: Maverick", year: 2022,
    genres: ["Action", "Drama"], rating: 8.2,
    trending: true, popular: false,
    image: posterBase + "/62HCnUTziyWcpDaBO2i1DX17ljH.jpg",
    colors: ["#102b42", "#d18b39"],
    director: "Joseph Kosinski", runtime: "2h 10m",
    cast: ["Tom Cruise", "Miles Teller"],
    synopsis: "Maverick trains a new group of pilots for a dangerous special mission."
  },
  {
    id: 5, title: "Spider-Man: No Way Home", year: 2021,
    genres: ["Action", "Sci-Fi"], rating: 8.2,
    trending: true, popular: false,
    image: posterBase + "/1g0dhYtq4irTY1GPXvft6k4YLjm.jpg",
    colors: ["#a51d24", "#183c68"],
    director: "Jon Watts", runtime: "2h 28m",
    cast: ["Tom Holland", "Zendaya"],
    synopsis: "Peter Parker asks Doctor Strange for help after his identity becomes public."
  },
  {
    id: 6, title: "Avengers: Endgame", year: 2019,
    genres: ["Action", "Sci-Fi"], rating: 8.4,
    trending: true, popular: false,
    image: posterBase + "/or06FN3Dka5tukK1e9sl16pB3iy.jpg",
    colors: ["#171717", "#8d633b"],
    director: "Anthony and Joe Russo", runtime: "3h 01m",
    cast: ["Robert Downey Jr.", "Chris Evans"],
    synopsis: "The Avengers work together to restore what was lost after a devastating battle."
  },
  {
    id: 7, title: "The Batman", year: 2022,
    genres: ["Action", "Thriller"], rating: 7.8,
    trending: true, popular: false,
    image: posterBase + "/74xTEgt7R36Fpooo50r9T25onhq.jpg",
    colors: ["#10151d", "#8d2424"],
    director: "Matt Reeves", runtime: "2h 56m",
    cast: ["Robert Pattinson", "Zoë Kravitz"],
    synopsis: "Batman investigates a series of crimes that reveal corruption in Gotham City."
  },
  {
    id: 8, title: "Joker", year: 2019,
    genres: ["Drama", "Thriller"], rating: 8.1,
    trending: false, popular: true,
    image: posterBase + "/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg",
    colors: ["#172b22", "#b83a35"],
    director: "Todd Phillips", runtime: "2h 02m",
    cast: ["Joaquin Phoenix", "Robert De Niro"],
    synopsis: "Arthur Fleck struggles to find his place in Gotham City."
  },
  {
    id: 9, title: "Inception", year: 2010,
    genres: ["Sci-Fi", "Action"], rating: 8.8,
    trending: false, popular: true,
    image: posterBase + "/oYuLEt3zVCKq57qu2F8dT7NIa6f.jpg",
    colors: ["#172c35", "#9a7048"],
    director: "Christopher Nolan", runtime: "2h 28m",
    cast: ["Leonardo DiCaprio", "Tom Hardy"],
    synopsis: "A skilled thief enters people's dreams to steal secrets and attempts an unusual mission."
  },
  {
    id: 10, title: "Interstellar", year: 2014,
    genres: ["Sci-Fi", "Drama"], rating: 8.7,
    trending: false, popular: true,
    image: posterBase + "/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
    colors: ["#111c2a", "#8a7258"],
    director: "Christopher Nolan", runtime: "2h 49m",
    cast: ["Matthew McConaughey", "Anne Hathaway"],
    synopsis: "A group of explorers travels through space to search for a new home for humanity."
  },
  {
    id: 11, title: "The Dark Knight", year: 2008,
    genres: ["Action", "Thriller"], rating: 9.0,
    trending: false, popular: true,
    image: posterBase + "/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
    colors: ["#111820", "#52616b"],
    director: "Christopher Nolan", runtime: "2h 32m",
    cast: ["Christian Bale", "Heath Ledger"],
    synopsis: "Batman faces a criminal mastermind who brings chaos to Gotham City."
  },
  {
    id: 12, title: "The Matrix", year: 1999,
    genres: ["Sci-Fi", "Action"], rating: 8.7,
    trending: false, popular: true,
    image: posterBase + "/f89U3ADr1oiB1s9GkdPOEpXUhNV.jpg",
    colors: ["#061b13", "#32804d"],
    director: "The Wachowskis", runtime: "2h 16m",
    cast: ["Keanu Reeves", "Laurence Fishburne"],
    synopsis: "A computer programmer discovers that the world around him is not what it seems."
  },
  {
    id: 13, title: "Titanic", year: 1997,
    genres: ["Romance", "Drama"], rating: 7.9,
    trending: false, popular: true,
    image: posterBase + "/9xjZS2rlVxm8SFx8kPC3aIGCOYQ.jpg",
    colors: ["#142c45", "#9c6e56"],
    director: "James Cameron", runtime: "3h 14m",
    cast: ["Leonardo DiCaprio", "Kate Winslet"],
    synopsis: "Two young people from different backgrounds meet aboard the famous ocean liner."
  },
  {
    id: 14, title: "Forrest Gump", year: 1994,
    genres: ["Drama", "Romance"], rating: 8.5,
    trending: false, popular: true,
    image: posterBase + "/arw2vcBveWOVZr6pxd9XTd1TdQa.jpg",
    colors: ["#385b37", "#b8a16b"],
    director: "Robert Zemeckis", runtime: "2h 22m",
    cast: ["Tom Hanks", "Robin Wright"],
    synopsis: "Forrest Gump experiences several important moments in American history."
  },
  {
    id: 15, title: "Whiplash", year: 2014,
    genres: ["Drama"], rating: 8.5,
    trending: false, popular: false,
    image: posterBase + "/7fn624j5lj3xTme2SgiLCeuedmO.jpg",
    colors: ["#171717", "#a64b25"],
    director: "Damien Chazelle", runtime: "1h 47m",
    cast: ["Miles Teller", "J.K. Simmons"],
    synopsis: "A young drummer studies under a demanding music instructor."
  },
  {
    id: 16, title: "La La Land", year: 2016,
    genres: ["Romance", "Drama"], rating: 8.0,
    trending: false, popular: false,
    image: posterBase + "/uDO8zWDhfWwoFdKS4fzkUJt0Rf0.jpg",
    colors: ["#263e79", "#d68a4d"],
    director: "Damien Chazelle", runtime: "2h 08m",
    cast: ["Ryan Gosling", "Emma Stone"],
    synopsis: "A musician and an aspiring actress pursue their dreams in Los Angeles."
  },
  {
    id: 17, title: "The Lord of the Rings", year: 2001,
    genres: ["Action", "Drama"], rating: 8.8,
    trending: false, popular: false,
    image: posterBase + "/6oom5QYQ2yQTMJIbnvbkBL9cHo6.jpg",
    colors: ["#263b25", "#a17c48"],
    director: "Peter Jackson", runtime: "2h 58m",
    cast: ["Elijah Wood", "Ian McKellen"],
    synopsis: "A young hobbit begins a dangerous journey to destroy a powerful ring."
  },
  {
    id: 18, title: "Harry Potter and the Philosopher's Stone", year: 2001,
    genres: ["Drama", "Action"], rating: 7.6,
    trending: false, popular: false,
    image: posterBase + "/wuMc08IPKEatf9rnMNXvIDxqP4W.jpg",
    colors: ["#172c45", "#b08a45"],
    director: "Chris Columbus", runtime: "2h 32m",
    cast: ["Daniel Radcliffe", "Emma Watson"],
    synopsis: "A young boy discovers he is a wizard and begins his education at Hogwarts."
  },
  {
    id: 19, title: "Pulp Fiction", year: 1994,
    genres: ["Thriller", "Comedy"], rating: 8.5,
    trending: false, popular: false,
    image: posterBase + "/vQWk5YBFWF4bZaofAbv0tShwBvQ.jpg",
    colors: ["#321c13", "#c18b42"],
    director: "Quentin Tarantino", runtime: "2h 34m",
    cast: ["John Travolta", "Samuel L. Jackson"],
    synopsis: "The lives of several characters become connected through a series of events in Los Angeles."
  },

  {
    id: 20, title: "The Shawshank Redemption", year: 1994,
    genres: ["Drama"], rating: 9.3, trending: false, popular: true,
    image: posterBase + "/9cqNxx0GxF0bflZmeSMuL5tnGzr.jpg",
    colors: ["#263b4a", "#b18a5b"],
    director: "Frank Darabont", runtime: "2h 22m",
    cast: ["Tim Robbins", "Morgan Freeman"],
    synopsis: "A banker forms an unlikely friendship while serving a long prison sentence."
  },
  {
    id: 21, title: "Fight Club", year: 1999,
    genres: ["Drama", "Thriller"], rating: 8.8, trending: false, popular: true,
    image: posterBase + "/pB8BM7pdSp6B6Ih7QZ4DrQ3PmJK.jpg",
    colors: ["#242424", "#a34b36"],
    director: "David Fincher", runtime: "2h 19m",
    cast: ["Brad Pitt", "Edward Norton"],
    synopsis: "An office worker forms an underground club with a mysterious acquaintance."
  },
  {
    id: 22, title: "Gladiator", year: 2000,
    genres: ["Action", "Drama"], rating: 8.5, trending: false, popular: true,
    image: posterBase + "/ty8TGRuvJLPUmAR1H1nRIsgwvim.jpg",
    colors: ["#38291d", "#b47b42"],
    director: "Ridley Scott", runtime: "2h 35m",
    cast: ["Russell Crowe", "Joaquin Phoenix"],
    synopsis: "A betrayed Roman general seeks justice in the arena."
  },
  {
    id: 23, title: "The Prestige", year: 2006,
    genres: ["Drama", "Thriller"], rating: 8.5, trending: false, popular: true,
    image: posterBase + "/bdN3gXuIZYaJP7ftKK2sU0nPtEA.jpg",
    colors: ["#171b25", "#9b7848"],
    director: "Christopher Nolan", runtime: "2h 10m",
    cast: ["Hugh Jackman", "Christian Bale"],
    synopsis: "Two rival magicians become consumed by their competition."
  },
  {
    id: 24, title: "Shutter Island", year: 2010,
    genres: ["Thriller", "Drama"], rating: 8.2, trending: false, popular: true,
    image: posterBase + "/kve20tXwUZpu4GUX8l6X7Z4jmL6.jpg",
    colors: ["#263746", "#9b7756"],
    director: "Martin Scorsese", runtime: "2h 18m",
    cast: ["Leonardo DiCaprio", "Mark Ruffalo"],
    synopsis: "A US marshal investigates a disappearance at a remote hospital."
  },
  {
    id: 25, title: "The Wolf of Wall Street", year: 2013,
    genres: ["Comedy", "Drama"], rating: 8.2, trending: false, popular: true,
    image: posterBase + "/34m2tygAYBGqA9MXKhRDtzYd4MR.jpg",
    colors: ["#243b49", "#b58a43"],
    director: "Martin Scorsese", runtime: "3h 00m",
    cast: ["Leonardo DiCaprio", "Jonah Hill"],
    synopsis: "A stockbroker rises quickly in finance and faces the consequences."
  },
  {
    id: 26, title: "The Social Network", year: 2010,
    genres: ["Drama"], rating: 7.8, trending: false, popular: true,
    image: posterBase + "/n0ybibhJtQ5icDqTp8eRytcIHJx.jpg",
    colors: ["#152b43", "#6b8ca6"],
    director: "David Fincher", runtime: "2h 00m",
    cast: ["Jesse Eisenberg", "Andrew Garfield"],
    synopsis: "The creation of a social networking website changes its founders' lives."
  },
  {
    id: 27, title: "Mad Max: Fury Road", year: 2015,
    genres: ["Action", "Sci-Fi"], rating: 8.1, trending: false, popular: true,
    image: posterBase + "/8tZYtuWezp8JbcsvHYO0O46tFbo.jpg",
    colors: ["#9a4825", "#e1a34c"],
    director: "George Miller", runtime: "2h 00m",
    cast: ["Tom Hardy", "Charlize Theron"],
    synopsis: "A road warrior helps a group escape across a dangerous desert."
  },
  {
    id: 28, title: "The Grand Budapest Hotel", year: 2014,
    genres: ["Comedy", "Drama"], rating: 8.1, trending: false, popular: true,
    image: posterBase + "/eWdyYQreja6JGCzqHWXpWHDrrPo.jpg",
    colors: ["#9a4d6b", "#e5b67b"],
    director: "Wes Anderson", runtime: "1h 39m",
    cast: ["Ralph Fiennes", "Tony Revolori"],
    synopsis: "A hotel concierge and his lobby boy become involved in an adventure."
  },
  {
    id: 29, title: "The Truman Show", year: 1998,
    genres: ["Comedy", "Drama"], rating: 8.2, trending: false, popular: true,
    image: posterBase + "/vuza0WqY239yBXOadKlGwJsZJFE.jpg",
    colors: ["#397b8c", "#e0b96a"],
    director: "Peter Weir", runtime: "1h 43m",
    cast: ["Jim Carrey", "Laura Linney"],
    synopsis: "A man begins to question the carefully arranged world around him."
  },
  {
    id: 30, title: "The Revenant", year: 2015,
    genres: ["Drama", "Action"], rating: 8.0, trending: false, popular: true,
    image: posterBase + "/ji3ecJphATlVgWNY0B0RVXZizdf.jpg",
    colors: ["#34433c", "#a98c69"],
    director: "Alejandro G. Iñárritu", runtime: "2h 36m",
    cast: ["Leonardo DiCaprio", "Tom Hardy"],
    synopsis: "A frontiersman struggles to survive in the wilderness."
  },
  {
    id: 31, title: "Avatar", year: 2009,
    genres: ["Sci-Fi", "Action"], rating: 7.9, trending: false, popular: true,
    image: posterBase + "/kyeqWdyUXW608qlYkRqosgbbJyK.jpg",
    colors: ["#174a68", "#65a7a0"],
    director: "James Cameron", runtime: "2h 42m",
    cast: ["Sam Worthington", "Zoe Saldaña"],
    synopsis: "A former marine becomes part of a conflict on Pandora."
  },
  {
    id: 32, title: "Jurassic Park", year: 1993,
    genres: ["Action", "Sci-Fi"], rating: 8.2, trending: false, popular: true,
    image: posterBase + "/oU7Oq2kFAAlGqbU4VoAE36g4hoI.jpg",
    colors: ["#173b2a", "#b2a05b"],
    director: "Steven Spielberg", runtime: "2h 07m",
    cast: ["Sam Neill", "Laura Dern"],
    synopsis: "Visitors explore a theme park where prehistoric creatures have returned."
  },
  {
    id: 33, title: "Coco", year: 2017,
    genres: ["Comedy", "Drama"], rating: 8.4, trending: false, popular: true,
    image: posterBase + "/gGEsBPAijhVUFoiNpgZXqRVWJt2.jpg",
    colors: ["#713a68", "#e7a34c"],
    director: "Lee Unkrich", runtime: "1h 45m",
    cast: ["Anthony Gonzalez", "Gael García Bernal"],
    synopsis: "A young music lover journeys into the Land of the Dead."
  },
  {
    id: 34, title: "Frozen", year: 2013,
    genres: ["Comedy", "Drama"], rating: 7.4, trending: false, popular: true,
    image: posterBase + "/kgwjIb2JDHRhNk13lmSxiClFjVk.jpg",
    colors: ["#4b829e", "#d7e8ed"],
    director: "Chris Buck and Jennifer Lee", runtime: "1h 42m",
    cast: ["Kristen Bell", "Idina Menzel"],
    synopsis: "A young woman sets out to find her sister and end an endless winter."
  },
  {
    id: 35, title: "Inside Out", year: 2015,
    genres: ["Comedy", "Drama"], rating: 8.1, trending: false, popular: true,
    image: posterBase + "/2H1TmgdfNtsKlU9jKdeuy8Qk9k9.jpg",
    colors: ["#4a5592", "#e4a34c"],
    director: "Pete Docter", runtime: "1h 35m",
    cast: ["Amy Poehler", "Phyllis Smith"],
    synopsis: "A young girl's emotions help her navigate a major life change."
  },
  {
    id: 36, title: "Finding Nemo", year: 2003,
    genres: ["Comedy", "Drama"], rating: 8.2, trending: false, popular: true,
    image: posterBase + "/eHuGQ10FUzK1mdOY69wF5pGgEf5.jpg",
    colors: ["#176b91", "#f28d45"],
    director: "Andrew Stanton", runtime: "1h 40m",
    cast: ["Albert Brooks", "Ellen DeGeneres"],
    synopsis: "A clownfish crosses the ocean to find his missing son."
  },
  {
    id: 37, title: "Up", year: 2009,
    genres: ["Comedy", "Drama"], rating: 8.3, trending: false, popular: true,
    image: posterBase + "/vpbaStTMt8qqXaEgnOR2EE4DNJk.jpg",
    colors: ["#4c8a9b", "#d5a85c"],
    director: "Pete Docter", runtime: "1h 36m",
    cast: ["Ed Asner", "Jordan Nagai"],
    synopsis: "A widower sets off on an extraordinary journey in a flying house."
  },
  {
    id: 38, title: "Toy Story", year: 1995,
    genres: ["Comedy", "Drama"], rating: 8.3, trending: false, popular: true,
    image: posterBase + "/uXDfjJbdP4ijW5hWSBrPrlKpxab.jpg",
    colors: ["#3c6594", "#d3a14a"],
    director: "John Lasseter", runtime: "1h 21m",
    cast: ["Tom Hanks", "Tim Allen"],
    synopsis: "A group of toys comes to life when their owner is away."
  },
  {
    id: 39, title: "The Incredibles", year: 2004,
    genres: ["Action", "Comedy"], rating: 8.0, trending: false, popular: true,
    image: posterBase + "/2LqaLgk4Z226KkgPJuiOQ58wvrm.jpg",
    colors: ["#a52e24", "#e4a84d"],
    director: "Brad Bird", runtime: "1h 55m",
    cast: ["Craig T. Nelson", "Holly Hunter"],
    synopsis: "A family of undercover superheroes is drawn back into action."
  },
  {
    id: 40, title: "Ratatouille", year: 2007,
    genres: ["Comedy", "Drama"], rating: 8.1, trending: false, popular: true,
    image: posterBase + "/t3vaWRPSf6WjDSamIkKDs1iQWna.jpg",
    colors: ["#6c3328", "#d4a24c"],
    director: "Brad Bird", runtime: "1h 51m",
    cast: ["Patton Oswalt", "Lou Romano"],
    synopsis: "A rat with a passion for cooking pursues a dream in Paris."
  },
  {
    id: 41, title: "WALL-E", year: 2008,
    genres: ["Sci-Fi", "Drama"], rating: 8.4, trending: false, popular: true,
    image: posterBase + "/hbhFnRzzg6ZDmm8YAmxBnQpQIPh.jpg",
    colors: ["#5d5a3e", "#c18c4d"],
    director: "Andrew Stanton", runtime: "1h 38m",
    cast: ["Ben Burtt", "Elissa Knight"],
    synopsis: "A small robot discovers a new purpose while exploring space."
  },
  {
    id: 42, title: "Black Panther", year: 2018,
    genres: ["Action", "Sci-Fi"], rating: 7.3, trending: false, popular: true,
    image: posterBase + "/uxzzxijgPIY7slzFvMotPv8wjKA.jpg",
    colors: ["#181b2a", "#6b3c70"],
    director: "Ryan Coogler", runtime: "2h 14m",
    cast: ["Chadwick Boseman", "Michael B. Jordan"],
    synopsis: "T'Challa returns home to take his place as king of Wakanda."
  },
  {
    id: 43, title: "Iron Man", year: 2008,
    genres: ["Action", "Sci-Fi"], rating: 7.9, trending: false, popular: true,
    image: posterBase + "/78lPtwv72eTNqFW9COBYI0dWDJa.jpg",
    colors: ["#772d25", "#b68b4a"],
    director: "Jon Favreau", runtime: "2h 06m",
    cast: ["Robert Downey Jr.", "Gwyneth Paltrow"],
    synopsis: "An engineer builds a powerful suit and chooses to protect others."
  },
  {
    id: 44, title: "Doctor Strange", year: 2016,
    genres: ["Action", "Sci-Fi"], rating: 7.5, trending: false, popular: true,
    image: posterBase + "/uGBVj3bEbCoZbDjjl9wTxcygko1.jpg",
    colors: ["#29204a", "#bd713d"],
    director: "Scott Derrickson", runtime: "1h 55m",
    cast: ["Benedict Cumberbatch", "Chiwetel Ejiofor"],
    synopsis: "A surgeon discovers a hidden world of mystic arts."
  },
  {
    id: 45, title: "Guardians of the Galaxy", year: 2014,
    genres: ["Action", "Sci-Fi"], rating: 8.0, trending: false, popular: true,
    image: posterBase + "/r7vmZjiyZw9rpJMQJdXpjgiCOk9.jpg",
    colors: ["#1c3156", "#c0783d"],
    director: "James Gunn", runtime: "2h 01m",
    cast: ["Chris Pratt", "Zoe Saldaña"],
    synopsis: "A group of unlikely space adventurers team up to protect the galaxy."
  },
  {
    id: 46, title: "Thor: Ragnarok", year: 2017,
    genres: ["Action", "Comedy"], rating: 7.9, trending: false, popular: true,
    image: posterBase + "/rzRwTcFvttcN1ZpX2xv4j3tSdJu.jpg",
    colors: ["#27516b", "#c07a3d"],
    director: "Taika Waititi", runtime: "2h 10m",
    cast: ["Chris Hemsworth", "Tom Hiddleston"],
    synopsis: "Thor faces a new threat while trying to save Asgard."
  },
  {
    id: 47, title: "Avengers: Infinity War", year: 2018,
    genres: ["Action", "Sci-Fi"], rating: 8.4, trending: false, popular: true,
    image: posterBase + "/7WsyChQLEftFiDOVTGkv3hFpyyt.jpg",
    colors: ["#35253c", "#b27b48"],
    director: "Anthony and Joe Russo", runtime: "2h 29m",
    cast: ["Robert Downey Jr.", "Chris Hemsworth"],
    synopsis: "The Avengers and their allies face a powerful threat across the universe."
  },
  {
    id: 48, title: "The Hunger Games", year: 2012,
    genres: ["Action", "Sci-Fi"], rating: 7.2, trending: false, popular: true,
    image: posterBase + "/yXCbOiVDCxO71zI7cuwBRXdftq8.jpg",
    colors: ["#343b2d", "#b98b4a"],
    director: "Gary Ross", runtime: "2h 22m",
    cast: ["Jennifer Lawrence", "Josh Hutcherson"],
    synopsis: "A teenager volunteers for a televised competition to protect her sister."
  },
  {
    id: 49, title: "Pirates of the Caribbean: The Curse of the Black Pearl", year: 2003,
    genres: ["Action", "Adventure"], rating: 8.1, trending: false, popular: true,
    image: posterBase + "/z8onk7LV9Mmw6zKz4hT6pzzvmvl.jpg",
    colors: ["#202d3b", "#a17b4b"],
    director: "Gore Verbinski", runtime: "2h 23m",
    cast: ["Johnny Depp", "Geoffrey Rush"],
    synopsis: "A blacksmith joins an eccentric pirate to rescue a kidnapped woman."
  },
  {
    id: 50, title: "Edge of Tomorrow", year: 2014,
    genres: ["Action", "Sci-Fi"], rating: 7.9, trending: false, popular: true,
    image: posterBase + "/xjw5trHV7Mwo61P0kCTy8paEkh.jpg",
    colors: ["#303a46", "#a56f45"],
    director: "Doug Liman", runtime: "1h 53m",
    cast: ["Tom Cruise", "Emily Blunt"],
    synopsis: "A soldier relives the same battle while trying to change its outcome."
  }
];
  const extraMovies = [

  [51, "Deadpool", 2016, ["Action", "Comedy"], 8.0, "fSRb7vyIP8rQpL0I47P3qUsEKX3.jpg", "#8c2020", "#292929", "Tim Miller", "1h 48m", ["Ryan Reynolds", "Morena Baccarin"], "A wisecracking antihero sets out on a personal mission."],

  [52, "Logan", 2017, ["Action", "Drama"], 8.1, "fnbjcRDYn6YviCcePDnGdyAkYsB.jpg", "#292929", "#9b7655", "James Mangold", "2h 17m", ["Hugh Jackman", "Patrick Stewart"], "An aging hero protects a young mutant on a difficult journey."],

  [53, "X-Men: Days of Future Past", 2014, ["Action", "Sci-Fi"], 7.9, "qKkFk9HELmABpcPoc1HHZGIxQ5a.jpg", "#263b55", "#a58a68", "Bryan Singer", "2h 12m", ["Hugh Jackman", "James McAvoy"], "Mutants work across time to prevent a dangerous future."],

  [54, "Captain America: The Winter Soldier", 2014, ["Action", "Sci-Fi"], 7.8, "tVFRpFw3xTedgPGqxW0AOI8Qhh0.jpg", "#173b59", "#9b3434", "Anthony and Joe Russo", "2h 16m", ["Chris Evans", "Scarlett Johansson"], "Captain America uncovers a mystery inside a powerful organization."],

  [55, "Ant-Man", 2015, ["Action", "Comedy"], 7.3, "rQRnQfUl3kfp78nCWq8Ks04vnq1.jpg", "#293d51", "#b88b4b", "Peyton Reed", "1h 57m", ["Paul Rudd", "Michael Douglas"], "A clever thief receives a suit that gives him extraordinary abilities."],

  [56, "Spider-Man: Homecoming", 2017, ["Action", "Comedy"], 7.4, "c24sv2weTHPsmDa7jEMN0m2P3RT.jpg", "#a52d2d", "#244d78", "Jon Watts", "2h 13m", ["Tom Holland", "Michael Keaton"], "Peter Parker balances school life with his responsibilities as a hero."],

  [57, "Shang-Chi and the Legend of the Ten Rings", 2021, ["Action", "Drama"], 7.4, "1BIoJGKbXjd00i5eC20ucsf0gHA.jpg", "#8b2929", "#d29a43", "Destin Daniel Cretton", "2h 12m", ["Simu Liu", "Awkwafina"], "A young man confronts his family's mysterious past."],

  [58, "Eternals", 2021, ["Action", "Sci-Fi"], 6.3, "lFByFSLV5WDJEv3KabbdAF959F2.jpg", "#283c50", "#a58a69", "Chloe Zhao", "2h 36m", ["Gemma Chan", "Richard Madden"], "A group of ancient beings reunites to protect humanity."],

  [59, "The Avengers", 2012, ["Action", "Sci-Fi"], 8.0, "RYMX2wcKCBAr24UyPD7xwmjaTn.jpg", "#283d55", "#a94c35", "Joss Whedon", "2h 23m", ["Robert Downey Jr.", "Chris Evans"], "A team of heroes joins forces to protect the world."],

  [60, "Captain Marvel", 2019, ["Action", "Sci-Fi"], 6.8, "AtsgWhDnHTq68L0lLsUrCnM7TjG.jpg", "#263b63", "#b68a45", "Anna Boden and Ryan Fleck", "2h 04m", ["Brie Larson", "Samuel L. Jackson"], "A pilot discovers her extraordinary powers and hidden history."],

  [61, "John Wick", 2014, ["Action", "Thriller"], 7.4, "fZPSd91yGE9fCcCe6OoQr6E3Bev.jpg", "#171b25", "#8b2525", "Chad Stahelski", "1h 41m", ["Keanu Reeves", "Michael Nyqvist"], "A retired hitman returns to a dangerous world."],

  [62, "John Wick: Chapter 2", 2017, ["Action", "Thriller"], 7.4, "hXWBc0ioZP3cN4zCu6SN3Y.jpg", "#202c3b", "#a34b3b", "Chad Stahelski", "2h 02m", ["Keanu Reeves", "Common"], "John Wick is drawn back into the world he wanted to leave behind."],

  [63, "Mission: Impossible - Fallout", 2018, ["Action", "Thriller"], 7.7, "AkJQpZp9WoNdj7pLYSj1L0RcMMN.jpg", "#283746", "#a35b39", "Christopher McQuarrie", "2h 27m", ["Tom Cruise", "Henry Cavill"], "An agent races to prevent a dangerous international crisis."],

  [64, "Skyfall", 2012, ["Action", "Thriller"], 7.8, "izrHg2UzxG3YXTBcKFaUbYp9LWA.jpg", "#202c35", "#a77c4a", "Sam Mendes", "2h 23m", ["Daniel Craig", "Javier Bardem"], "James Bond faces a threat connected to his past."],

  [65, "Casino Royale", 2006, ["Action", "Thriller"], 7.6, "lMrxYKKhd4lqRzwUHAy5gcx9PSO.jpg", "#172d43", "#a58b64", "Martin Campbell", "2h 24m", ["Daniel Craig", "Eva Green"], "James Bond takes on a high-stakes mission."],

  [66, "No Time to Die", 2021, ["Action", "Thriller"], 7.3, "iUgygt3fscRoKWCV1d0C7FbM9TP.jpg", "#27394b", "#a65c40", "Cary Joji Fukunaga", "2h 43m", ["Daniel Craig", "Rami Malek"], "Bond returns from retirement for one final mission."],

  [67, "Baby Driver", 2017, ["Action", "Drama"], 7.6, "rmnQ9jKW72bHu8uKlMjPIb2VLMI.jpg", "#9a2929", "#e2a34b", "Edgar Wright", "1h 53m", ["Ansel Elgort", "Lily James"], "A talented young driver tries to leave a life of crime."],

  [68, "The Bourne Identity", 2002, ["Action", "Thriller"], 7.9, "bXQIL36VQdzJ69lcjQR1WQzJqQR.jpg", "#34434c", "#9b805e", "Doug Liman", "1h 59m", ["Matt Damon", "Franka Potente"], "A man with no memory tries to discover his identity."],

  [69, "The Equalizer", 2014, ["Action", "Thriller"], 7.3, "2eQfjqlvPAxd9aLDs8DvsKLnfed.jpg", "#252a30", "#a36d43", "Antoine Fuqua", "2h 12m", ["Denzel Washington", "Chloe Grace Moretz"], "A quiet man uses his skills to help people in trouble."],

  [70, "The Martian", 2015, ["Sci-Fi", "Drama"], 8.0, "3ndAx3weG6KDkJIRMCi5vXX6Dyb.jpg", "#a54e2b", "#d7a15c", "Ridley Scott", "2h 24m", ["Matt Damon", "Jessica Chastain"], "An astronaut uses science and determination to survive on Mars."],

  [71, "Gravity", 2013, ["Sci-Fi", "Thriller"], 7.7, "kZ2nZw8D681aphje8NJi8EfbL1U.jpg", "#172b42", "#668da5", "Alfonso Cuaron", "1h 31m", ["Sandra Bullock", "George Clooney"], "Two astronauts struggle to return home after an accident in space."],

  [72, "Arrival", 2016, ["Sci-Fi", "Drama"], 7.9, "x2FJsf1ElAgr63Y3PNPtJrcmpoe.jpg", "#273e50", "#a58b69", "Denis Villeneuve", "1h 56m", ["Amy Adams", "Jeremy Renner"], "A linguist works to understand mysterious visitors from another world."],

  [73, "Blade Runner 2049", 2017, ["Sci-Fi", "Thriller"], 8.0, "gajva2L0rPYkEWjzgFlBXCAVBE5.jpg", "#b75b35", "#293b59", "Denis Villeneuve", "2h 44m", ["Ryan Gosling", "Harrison Ford"], "A new discovery leads a blade runner to search for answers."],

  [74, "Ready Player One", 2018, ["Action", "Sci-Fi"], 7.4, "pU1ULUq8D3iRxl1fdX2lZIzdHuI.jpg", "#263b70", "#bd783f", "Steven Spielberg", "2h 20m", ["Tye Sheridan", "Olivia Cooke"], "A teenager enters a virtual world in search of a hidden prize."],

  [75, "District 9", 2009, ["Sci-Fi", "Drama"], 7.8, "tuGlQkqLxnodDSk6mp5c2wvxUEd.jpg", "#52604b", "#a17a50", "Neill Blomkamp", "1h 52m", ["Sharlto Copley", "Jason Cope"], "A government worker becomes involved in an unusual alien situation."],

  [76, "Elysium", 2013, ["Sci-Fi", "Action"], 6.6, "tHkjoAxmhp3Eau1h8gG5s.jpg", "#354b5a", "#a56f45", "Neill Blomkamp", "1h 49m", ["Matt Damon", "Jodie Foster"], "A man fights for a chance at a better future."],

  [77, "A Quiet Place", 2018, ["Thriller", "Drama"], 7.5, "nAU74GmpUk7t5iklEp3bufwDq4n.jpg", "#293a31", "#a58a67", "John Krasinski", "1h 30m", ["Emily Blunt", "John Krasinski"], "A family must live carefully in a world where sound brings danger."],

  [78, "Get Out", 2017, ["Thriller", "Drama"], 7.6, "tFXcEccSQMf3lfhfXKSU9iRBpa3.jpg", "#263d35", "#a34c42", "Jordan Peele", "1h 44m", ["Daniel Kaluuya", "Allison Williams"], "A weekend visit becomes increasingly mysterious and unsettling."],

  [79, "Parasite", 2019, ["Thriller", "Drama"], 8.5, "7IiTTgloJzvGI1TAYymCfbfl3vT.jpg", "#263b30", "#b5a17a", "Bong Joon-ho", "2h 12m", ["Song Kang-ho", "Choi Woo-shik"], "Two families from different backgrounds become connected."],

  [80, "Knives Out", 2019, ["Thriller", "Comedy"], 7.9, "pThyQovXQrw2m0s9x82twj48Jq4.jpg", "#263c50", "#b68a4c", "Rian Johnson", "2h 10m", ["Daniel Craig", "Chris Evans"], "A detective investigates a mysterious family gathering."],

  [81, "Gone Girl", 2014, ["Thriller", "Drama"], 8.1, "lv5xShBIDPe7m4ufdlV0IAc7Avk.jpg", "#273644", "#a17d62", "David Fincher", "2h 29m", ["Ben Affleck", "Rosamund Pike"], "A disappearance turns a marriage into a complicated mystery."],

  [82, "Se7en", 1995, ["Thriller", "Drama"], 8.6, "6yoghtyTpznpBik8EngEmJskneI.jpg", "#252c32", "#8c765d", "David Fincher", "2h 07m", ["Brad Pitt", "Morgan Freeman"], "Two detectives investigate a series of mysterious crimes."],

  [83, "The Silence of the Lambs", 1991, ["Thriller", "Drama"], 8.6, "uS9m8OBk1A8eM9I042bx8XXpqAq.jpg", "#30372e", "#9b7651", "Jonathan Demme", "1h 58m", ["Jodie Foster", "Anthony Hopkins"], "A trainee investigator seeks help solving a difficult case."],

  [84, "The Departed", 2006, ["Thriller", "Drama"], 8.5, "nT97ifVT2J1yMQmeq20Qblg61T.jpg", "#252b38", "#9c754c", "Martin Scorsese", "2h 31m", ["Leonardo DiCaprio", "Matt Damon"], "Two men work undercover on opposite sides of the law."],

  [85, "Good Will Hunting", 1997, ["Drama", "Romance"], 8.3, "bABCBKYBK7A5G1x0FzoeoNfuj2.jpg", "#354b50", "#c09a65", "Gus Van Sant", "2h 06m", ["Matt Damon", "Robin Williams"], "A gifted young man discovers new possibilities with the help of a mentor."],

  [86, "Catch Me If You Can", 2002, ["Drama", "Comedy"], 8.1, "ctjEj2xM32OvBXCq8zAdK3ZrsAj.jpg", "#28506c", "#c49a50", "Steven Spielberg", "2h 21m", ["Leonardo DiCaprio", "Tom Hanks"], "A clever young man takes on different identities while being pursued."],

  [87, "The Green Mile", 1999, ["Drama", "Thriller"], 8.6, "8VG8fDNiy50H4FedGwdSVUPoaJe.jpg", "#304c39", "#b19a6b", "Frank Darabont", "3h 09m", ["Tom Hanks", "Michael Clarke Duncan"], "A prison guard meets a prisoner with an extraordinary gift."],

  [88, "The Pursuit of Happyness", 2006, ["Drama", "Romance"], 8.0, "lBYOKAMcxIvuk9s9h7Gf5c7N4i.jpg", "#354d61", "#c39a62", "Gabriele Muccino", "1h 57m", ["Will Smith", "Jaden Smith"], "A father works hard to build a better future for his son."],

  [89, "The Imitation Game", 2014, ["Drama", "Thriller"], 8.0, "zSqJ1qFq8NXFfi7JeIYMlzyR0dx.jpg", "#344253", "#a98b68", "Morten Tyldum", "1h 54m", ["Benedict Cumberbatch", "Keira Knightley"], "A mathematician helps solve an important wartime code."],

  [90, "The Theory of Everything", 2014, ["Drama", "Romance"], 7.7, "6gIJuFHh5Lj4dNaPG3TzIMl7L68.jpg", "#354c60", "#b28e65", "James Marsh", "2h 03m", ["Eddie Redmayne", "Felicity Jones"], "A story about scientist Stephen Hawking and his life."],

  [91, "Little Women", 2019, ["Drama", "Romance"], 7.8, "yn5ihODtZ7ofn8pDYfxCmxh8AXI.jpg", "#9a5d52", "#e0b77e", "Greta Gerwig", "2h 15m", ["Saoirse Ronan", "Florence Pugh"], "Four sisters grow up and follow their own dreams."],

  [92, "Pride and Prejudice", 2005, ["Romance", "Drama"], 7.8, "sGjIvtVvTlWnia2zfJfHz81pZ9Q.jpg", "#465d50", "#c9a77a", "Joe Wright", "2h 09m", ["Keira Knightley", "Matthew Macfadyen"], "A young woman navigates family expectations and unexpected feelings."],

  [93, "The Fault in Our Stars", 2014, ["Romance", "Drama"], 7.7, "sc6XLX6J714LDkVV3Ys3clgypQS.jpg", "#354c6a", "#d09a65", "Josh Boone", "2h 06m", ["Shailene Woodley", "Ansel Elgort"], "Two teenagers meet and form a meaningful connection."],

  [94, "500 Days of Summer", 2009, ["Romance", "Comedy"], 7.7, "5SjtNPD1bb182vzQccvEUpXHFjN.jpg", "#3b5c78", "#d49b4d", "Marc Webb", "1h 35m", ["Joseph Gordon-Levitt", "Zooey Deschanel"], "A young man reflects on a relationship and what it taught him."],

  [95, "About Time", 2013, ["Romance", "Comedy"], 7.8, "iR1bVfURbN7r1C46WHFbwCkVve.jpg", "#4a6654", "#d4a46a", "Richard Curtis", "2h 03m", ["Domhnall Gleeson", "Rachel McAdams"], "A young man discovers an unusual ability that changes how he sees life."],

  [96, "Crazy Rich Asians", 2018, ["Romance", "Comedy"], 6.9, "1XxL4LJ5WHdrcYcihEZUCgNCpAW.jpg", "#9a3e59", "#e1b45c", "Jon M. Chu", "2h 01m", ["Constance Wu", "Henry Golding"], "A woman discovers her partner's wealthy family and their traditions."],

  [97, "The Devil Wears Prada", 2006, ["Comedy", "Drama"], 7.0, "8912AsVuS7Sj915apArUFbv6F9L.jpg", "#292b38", "#b34c55", "David Frankel", "1h 49m", ["Meryl Streep", "Anne Hathaway"], "A new assistant learns the challenges of working in fashion."],

  [98, "The Intern", 2015, ["Comedy", "Drama"], 7.1, "eKi8dIrr8voobbaGzDpe8w0PVbC.jpg", "#3b5360", "#c19b6a", "Nancy Meyers", "2h 01m", ["Robert De Niro", "Anne Hathaway"], "A retired man starts a new chapter as an intern at a company."],

  [99, "Hidden Figures", 2016, ["Drama"], 7.8, "9lfz2W2uGjyow3am00rsPJ8iOyq.jpg", "#294c70", "#c49a5e", "Theodore Melfi", "2h 07m", ["Taraji P. Henson", "Octavia Spencer"], "Three mathematicians make important contributions to space exploration."],

  [100, "The King's Speech", 2010, ["Drama"], 8.0, "pVNKXVj4x5p5s8P4q7xZ.jpg", "#344b55", "#b69a70", "Tom Hooper", "1h 58m", ["Colin Firth", "Geoffrey Rush"], "A king works with a speech therapist to overcome a personal challenge."]

];

// Add the new movies to the original movies array
movies.push(
  ...extraMovies.map(movie => ({
    id: movie[0],
    title: movie[1],
    year: movie[2],
    genres: movie[3],
    rating: movie[4],
    trending: false,
    popular: true,
    image: posterBase + "/" + movie[5],
    colors: [movie[6], movie[7]],
    director: movie[8],
    runtime: movie[9],
    cast: movie[10],
    synopsis: movie[11]
  }))
);


    


// =========================================
// 2. PAGE ELEMENTS
// =========================================

const searchInput = document.getElementById("search-input");
const genreChips = document.getElementById("genres");
const resultsSection = document.getElementById("results-section");
const resultsTitle = document.getElementById("results-title");
const resultsGrid = document.getElementById("results-grid");
const resultsEmpty = document.getElementById("results-empty");
const trendingSection = document.getElementById("trending-section");
const popularSection = document.getElementById("popular-section");
const trendingGrid = document.getElementById("trending-grid");
const popularGrid = document.getElementById("popular-grid");
const watchlistGrid = document.getElementById("watchlist-grid");
const watchlistEmpty = document.getElementById("watchlist-empty");
const detailsContent = document.getElementById("details-content");
const similarGrid = document.getElementById("similar-grid");

// =========================================
// 3. APP STATE
// =========================================

const genres = ["All", "Action", "Comedy", "Romance", "Thriller", "Sci-Fi", "Drama"];

let currentGenre = "All";
let currentSearch = "";
let currentDetailsId = null;

let watchlist = [];

try {
  watchlist = JSON.parse(localStorage.getItem("cinescope-watchlist")) || [];
} catch (error) {
  watchlist = [];
}

// =========================================
// 4. WATCHLIST
// =========================================

function saveWatchlist() {
  localStorage.setItem("cinescope-watchlist", JSON.stringify(watchlist));
}

function isInWatchlist(id) {
  return watchlist.includes(id);
}

function toggleWatchlist(id) {
  if (isInWatchlist(id)) {
    watchlist = watchlist.filter(savedId => savedId !== id);
  } else {
    watchlist.push(id);
  }

  saveWatchlist();
  refreshAll();
}

// =========================================
// 5. MOVIE POSTER
// =========================================

function getPosterHTML(movie) {
  return `
    <img
      src="${movie.image}"
      alt="${movie.title} official movie poster"
      loading="lazy"
      onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';"
    >
    <div class="poster-placeholder"
      style="background:linear-gradient(160deg, ${movie.colors[0]}, ${movie.colors[1]}); display:none;">
      ${movie.title}
    </div>
  `;
}

// =========================================
// 6. MOVIE CARDS
// =========================================

function createMovieCard(movie) {
  const saved = isInWatchlist(movie.id);

  const card = document.createElement("article");
  card.className = "movie-card";

  card.innerHTML = `
    <div class="poster">
      ${getPosterHTML(movie)}
      <span class="rating-badge">⭐ ${movie.rating}</span>
      <button class="watch-btn ${saved ? "saved" : ""}"
        title="${saved ? "Remove from watchlist" : "Add to watchlist"}">
        ${saved ? "✔" : "🔖"}
      </button>
    </div>

    <div class="card-info">
      <h3>${movie.title}</h3>
      <p>${movie.year} • ${movie.genres[0]}</p>
    </div>
  `;

  card.addEventListener("click", () => openDetails(movie.id));

  card.querySelector(".watch-btn").addEventListener("click", event => {
    event.stopPropagation();
    toggleWatchlist(movie.id);
  });

  return card;
}

function renderGrid(container, movieList) {
  if (!container) return;

  container.innerHTML = "";

  movieList.forEach(movie => {
    container.appendChild(createMovieCard(movie));
  });
}

// =========================================
// 7. GENRE FILTERS
// =========================================

function renderGenreChips() {
  if (!genreChips) return;

  genreChips.innerHTML = "";

  genres.forEach(genre => {
    const chip = document.createElement("button");

    chip.className = "chip" + (genre === currentGenre ? " active" : "");
    chip.textContent = genre;

    chip.addEventListener("click", () => {
      currentGenre = genre;
      renderGenreChips();
      renderHome();
    });

    genreChips.appendChild(chip);
  });
}

// =========================================
// 8. SEARCH AND FILTER
// =========================================

function getFilteredMovies() {
  const searchTerm = currentSearch.trim().toLowerCase();

  return movies.filter(movie => {
    const matchesGenre =
      currentGenre === "All" || movie.genres.includes(currentGenre);

    const matchesSearch =
      movie.title.toLowerCase().includes(searchTerm);

    return matchesGenre && matchesSearch;
  });
}

function renderHome() {
  const isFiltering =
    currentGenre !== "All" || currentSearch.trim() !== "";

  if (trendingSection)
    trendingSection.classList.toggle("hidden", isFiltering);

  if (popularSection)
    popularSection.classList.toggle("hidden", isFiltering);

  if (resultsSection)
    resultsSection.classList.toggle("hidden", !isFiltering);

  if (isFiltering) {
    const results = getFilteredMovies();

    if (resultsTitle)
      resultsTitle.textContent = `Showing ${results.length} movies`;

    renderGrid(resultsGrid, results);

    if (resultsEmpty)
      resultsEmpty.classList.toggle("hidden", results.length > 0);

  } else {
    renderGrid(trendingGrid, movies.filter(movie => movie.trending));
    renderGrid(popularGrid, movies.filter(movie => movie.popular));
  }
}

if (searchInput) {
  searchInput.addEventListener("input", () => {
    currentSearch = searchInput.value;
    renderHome();
  });
}

// =========================================
// 9. WATCHLIST PAGE
// =========================================

function renderWatchlist() {
  const savedMovies = movies.filter(movie => isInWatchlist(movie.id));

  renderGrid(watchlistGrid, savedMovies);

  if (watchlistEmpty) {
    watchlistEmpty.classList.toggle("hidden", savedMovies.length > 0);
  }
}

// =========================================
// 10. MOVIE DETAILS PAGE
// =========================================

function renderDetails(id) {
  const movie = movies.find(item => item.id === id);

  if (!movie || !detailsContent) return;

  const saved = isInWatchlist(id);

  const trailerUrl =
    "https://www.youtube.com/results?search_query=" +
    encodeURIComponent(movie.title + " trailer");

  detailsContent.innerHTML = `
    <div class="details-grid">

      <div class="details-poster poster">
        ${getPosterHTML(movie)}
      </div>

      <div class="details-info">

        <div class="meta-row">
          <span class="pill">${movie.year}</span>
          <span class="pill rating">⭐ ${movie.rating} / 10</span>
        </div>

        <h1>${movie.title}</h1>

        <div class="genre-row">
          ${movie.genres.map(genre =>
            `<span class="genre-tag">${genre}</span>`
          ).join("")}
        </div>

        <p class="synopsis">${movie.synopsis}</p>

        <div class="action-row">
          <button class="btn primary" id="details-watch-btn">
            ${saved ? "✔ In Watchlist" : "🔖 Add to Watchlist"}
          </button>

          <a class="btn outline" href="${trailerUrl}"
             target="_blank" rel="noopener">
             ▶ Watch Trailer
          </a>
        </div>

        <div class="facts">
          <div>
            <span>DIRECTOR</span>
            <strong>${movie.director}</strong>
          </div>

          <div>
            <span>RUNTIME</span>
            <strong>${movie.runtime}</strong>
          </div>

          <div>
            <span>TOP CAST</span>
            <strong>${movie.cast.join(", ")}</strong>
          </div>
        </div>

      </div>
    </div>
  `;

  document.getElementById("details-watch-btn")
    .addEventListener("click", () => toggleWatchlist(id));

  const similar = movies
    .filter(item =>
      item.id !== id &&
      item.genres.some(genre => movie.genres.includes(genre))
    )
    .slice(0, 5);

  renderGrid(similarGrid, similar);
}

function openDetails(id) {
  currentDetailsId = id;
  renderDetails(id);
  showView("details");
}

// =========================================
// 11. PAGE NAVIGATION
// =========================================

const views = {
  home: "home-view",
  details: "details-view",
  watchlist: "watchlist-view"
};

function showView(name) {
  Object.values(views).forEach(viewId => {
    const view = document.getElementById(viewId);
    if (view) view.classList.add("hidden");
  });

  const selectedView = document.getElementById(views[name]);

  if (selectedView) {
    selectedView.classList.remove("hidden");
  }

  document.querySelectorAll(".nav-link").forEach(link => {
    link.classList.toggle("active", link.dataset.nav === name);
  });

  window.scrollTo(0, 0);
}

document.querySelectorAll("[data-view]").forEach(link => {
  link.addEventListener("click", event => {
    event.preventDefault();

    showView(link.dataset.view);

    const target = link.getAttribute("href");

    if (target && target.startsWith("#")) {
      const section = document.querySelector(target);

      if (section) {
        section.scrollIntoView({ behavior: "smooth" });
      }
    }
  });
});

// =========================================
// 12. HERO BUTTONS
// =========================================

const exploreButton = document.getElementById("explore-btn");

if (exploreButton) {
  exploreButton.addEventListener("click", () => {
    showView("home");

    const discover = document.getElementById("discover");

    if (discover) {
      discover.scrollIntoView({ behavior: "smooth" });
    }
  });
}

const heroWatchlistButton =
  document.getElementById("hero-watchlist-btn");

if (heroWatchlistButton) {
  heroWatchlistButton.addEventListener("click", () => {
    showView("watchlist");
  });
}

const searchToggle = document.getElementById("search-toggle");

if (searchToggle) {
  searchToggle.addEventListener("click", () => {
    showView("home");

    const discover = document.getElementById("discover");

    if (discover) {
      discover.scrollIntoView({ behavior: "smooth" });
    }

    if (searchInput) searchInput.focus();
  });
}

const backButton = document.getElementById("back-btn");

if (backButton) {
  backButton.addEventListener("click", () => {
    showView("home");
  });
}

// =========================================
// 13. REFRESH EVERYTHING
// =========================================

function refreshAll() {
  renderHome();
  renderWatchlist();

  const detailsView = document.getElementById("details-view");

  const detailsOpen =
    detailsView && !detailsView.classList.contains("hidden");

  if (detailsOpen && currentDetailsId !== null) {
    renderDetails(currentDetailsId);
  }
}

// =========================================
// 14. START THE WEBSITE
// =========================================

renderGenreChips();
renderHome();
renderWatchlist();
showView("home");

console.log("CineScope website loaded successfully!");
