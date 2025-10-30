$(document).ready(function(){

    let todoItems = [];

    const getList = function(todoItems){
        $('.todo-item-container').empty();

        $.each(todoItems, function(index, item){
            $('.todo-item-container').append(`
                <div class="todo-item my-3">
                    <h5 class="todo-item-name text-capitalize">${item}</h5>
                    <div class="todo-item-icons">
                        <a href="#" class="todo-complete-item mx-2 todo-item-icon">
                            <i class="far fa-check-circle"></i>
                        </a>
                        <a href="#" class="todo-edit-item mx-2 todo-item-icon">
                            <i class="far fa-edit"></i>
                        </a>
                        <a href="#" class="todo-delete-item todo-item-icon">
                            <i class="far fa-times-circle"></i>
                        </a>
                    </div>
                </div>` );
        });
    }

    const getLocalStorage = function(){
        const todoStorage = localStorage.getItem('todo');
        if (todoStorage === 'undefined' || todoStorage === null){
            todoItems = [];
        } else {
            todoItems = JSON.parse(todoStorage);
            getList(todoItems);
        }
    }

    const setLocalStorage = function(todoItems){
        localStorage.setItem('todo', JSON.stringify(todoItems));
    }

    getLocalStorage();

    $('#todo-form').on('submit', function(e){ 
        e.preventDefault();
        const itemName = $('#todo-input').val();
        
        if (itemName.length === 0){
            $('.todo-feedback').html('Please Enter Valid Value');
            $('.todo-feedback').addClass('todo-show-item alert-danger');
            setTimeout(
                function(){
                    $('.todo-feedback').removeClass('todo-show-item alert-danger');
                }, 3000);
        } else {
            todoItems.push(itemName);
            setLocalStorage(todoItems);
            getList(todoItems);
        }
        
        $('#todo-input').val('');

    });

    $('#clear-all-items').on('click', function(){
        todoItems = [];
        localStorage.clear();
        getList(todoItems);
    });

    $('.todo-item-container').on('click', '.todo-complete-item', function(){
        $(this).closest('.todo-item').find('.todo-item-name').toggleClass('todo-completed');
        $(this).toggleClass('todo-visibility');
    });

    $('.todo-item-container').on('click', '.todo-edit-item', function(){
        const item = $(this).closest('.todo-item');
        const itemName = item.find('.todo-item-name').text();
        $('#todo-input').val(itemName);
        item.remove();

        todoItems = todoItems.filter(function(item){
            return item !== itemName;
        });
        setLocalStorage(todoItems);
    });

    $('.todo-item-container').on('click', '.todo-delete-item', function(){
        const item = $(this).closest('.todo-item');
        const itemName = item.find('.todo-item-name').text();
        item.remove();

        todoItems = todoItems.filter(function(item){
            return item !== itemName;
        });
        setLocalStorage(todoItems);
    });
});