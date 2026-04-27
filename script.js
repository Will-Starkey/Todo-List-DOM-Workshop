// Get elements from the page
const taskInput = document.getElementsByTagName('input')[0];
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');

addBtn.addEventListener('click', () => {
  const taskText = taskInput.value;

  // Create the element
  const li = document.createElement('li');

  // Add text to the element
  li.textContent = taskText;

  // Add the element to the DOM
  taskList.append(li);

  li.addEventListener('click', () => {
    li.classList.toggle('done');
  });

  // Create a remove button
  const removeBtn = document.createElement('button');
  // added label to the button
  removeBtn.textContent = '❌';
  // add eventlistener
  removeBtn.addEventListener('click', () => {
    li.remove();
  });
  //Add the button to the task li
  li.append(removeBtn);
});
