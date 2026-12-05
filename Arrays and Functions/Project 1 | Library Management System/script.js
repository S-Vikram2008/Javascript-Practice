        let books = [
            "JavaScript Basics",
            "Python Programming",
            "Web Development",
            "Data Structures",
            "Computer Networks"
        ];

        let prices = [250, 400, 150, 300, 500];

        // Converting all book titles to upper case for easy comparison
        books=books.map((book)=>book.toUpperCase());

        

        lstgroup=document.getElementById('lstgroup');
        success=document.getElementById('success');
        danger=document.getElementById('danger');
        warning=document.getElementById('warning');
        successreplace=document.getElementById('successreplace');
        dangerreplace=document.getElementById('dangerreplace');
        warningreplace=document.getElementById('warningreplace');

        addbtn=document.getElementById('addbtn');
        title=document.getElementById('book-title');

        addbtn.addEventListener("click",function()
        {
                addBook(title.value.toUpperCase()); 
        })

        searchbtn=document.getElementById('searchbtn');
        searchtitle=document.getElementById('book-search-title');
        let output='';

        searchbtn.addEventListener("click",function(){
            searchBook(searchtitle.value.toUpperCase());
        })

        replacebtn=document.getElementById('replacebtn');
        replacetitle=document.getElementById('book-replace-title');
        replaceindex=document.getElementById('book-index');

        replacebtn.addEventListener("click",function(){
            replaceBook(Number(replaceindex.value),replacetitle.value.toUpperCase());
        })



        function addBook(title)
        {
            if (title)
            {
                if (!(books.includes(title))){
                    books.push(title);
                    success.removeAttribute('hidden');
                    danger.setAttribute("hidden","");
                    warning.setAttribute("hidden","");
                }
                else{
                    success.setAttribute('hidden','');
                    danger.setAttribute('hidden','');
                    warning.removeAttribute('hidden');
                }
                
            }
            else{
                danger.removeAttribute('hidden');
                success.setAttribute('hidden','');
                warning.setAttribute('hidden','');
            }
        }

        function removeLastBook(){
            books.pop();
        }

        function addBookAtBeginning(title){
            books.unshift(title);
        }
        
        function removeFirstBook(){
            books.shift();
        }

        function extractBooks(){
            return books.slice(0,3);
        }

        function replaceBook(index,title){
            if ((index<books.length) && (index>=0)){
                if (!(title)){
                    dangerreplace.removeAttribute("hidden");
                    successreplace.setAttribute("hidden","");
                    warningreplace.setAttribute("hidden","");
                }
                else{
                    books.splice(index,1,title);
                    successreplace.removeAttribute("hidden");
                    dangerreplace.setAttribute("hidden","");
                    warningreplace.setAttribute("hidden","");
                }
            }
            else{
                successreplace.setAttribute("hidden","");
                warningreplace.removeAttribute("hidden");
                dangerreplace.setAttribute("hidden","");
            }
            

        }

        function searchBook(title){
            output='';
            let flag=false;
            output+=`<li class="list-group-item"><b>Search Results :</b> </li>`;
            for (let book of books){
                if (book==title){
                    output += `<li class="list-group-item">${book}</li>`;
                    flag=true;
                }
            }
            lstgroup.removeAttribute('hidden');
            if (flag==false){
                output+=`<li class="list-group-item"><b>No Results Found ...</b> </li>`;
            }
            lstgroup.innerHTML=output;
        }

        // Find all books that contain PROGRAMMING
        function findBooks(substr){
            let subBooks=[];
            subBooks=books.filter((book)=>book.includes(substr.toUpperCase()));
            return subBooks;
        }

        // To use reduce() to calculate sum of all prices of the book ... 
        function pagecount(prices){
            let count=prices.reduce((sum,price)=>sum+price,0);
            return count;
        }
        
        // To sort the prices of the book in ascending and descending order ...
        function sortprices(prices,reverse=true){
            if (reverse==true){
                return prices.sort((a,b)=>a-b);
            }
            else if (reverse==false){
                return prices.sort((a,b)=>b-a);
            }
            else{
                return "Invalid reverse parameter ...";
            }
        }

        // To find the first Book that contains a substring in it ... 
        function findBook(substr){
            return books.find((book)=>book.includes(substr.toUpperCase()));
        }

        // Printing all books names in the console 
        function displayBook(books){
            books.forEach((book)=>console.log(book));
        }

        // Converting all book titles into upper case using anonymous functions ...
        function upperBooks(books){
            books=books.map(function(book){
                return book.toUpperCase();
            })
            return books;
        }

        // Finding index of a book in the books array ...
        function findIndex(title){
            let index=books.indexOf(title.toUpperCase())
            if (index==-1){
                return "Invalid Book title ... ";
            }
            else{
                return index;
            }
        }

        // Convert the array into a string with each elements seperated by |
        function convertString(books){
            let s=books.join('|');
            return s;
        }
