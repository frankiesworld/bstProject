class Node {
  constructor(data, left = null, right = null) {
    this.data = data;
    this.left = left;
    this.right = right;
  }
}

class Tree {
  constructor(array) {
    this.root = this.buildTree(array);
  }
  buildTree(array) {
    if (array.length === 0) return null;
    const sortedArray = [...new Set(array)].sort((a, b) => a - b);
    const mid = Math.floor(sortedArray.length / 2);
    const root = new Node(sortedArray[mid]);
    root.left = this.buildTree(sortedArray.slice(0, mid));
    root.right = this.buildTree(sortedArray.slice(mid + 1));
    return root;
  }
  includes(value) {
    let current = this.root;
    while (current !== null) {
      if (current.data === value) return true;
      if (value < current.data) current = current.left;
      else current = current.right;
    }
    return false;
  }
  insert(value) {
    if (this.root === null) {
      this.root = new Node(value);
      return;
    }
    let current = this.root;
    while (current !== null) {
      if (current.data === value) return;
      if (value < current.data) {
        if (current.left === null) {
          current.left = new Node(value);
          return;
        }
        current = current.left;
      } else {
        if (current.right === null) {
          current.right = new Node(value);
          return;
        }
        current = current.right;
      }
    }
  }
  deleteItem(value) {
    let current = this.root;
    let parent = null;
    while (current !== null && current.data !== value) {
      parent = current;

      if (value < current.data) current = current.left;
      else current = current.right;
    }
    if (current === null) return false;
    if (current.left === null && current.right === null) {
      if (parent === null) {
        this.root = null;
      } else if (parent.left === current) {
        parent.left = null;
      } else {
        parent.right = null;
      }
      return;
    }
    if (current.left === null || current.right === null) {
      const child = current.left === null ? current.right : current.left;
      if (parent === null) {
        this.root = child;
      } else if (parent.left === current) {
        parent.left = child;
      } else {
        parent.right = child;
      }
      return;
    }
    let successor = current.right;
    let successorParent = current;
    while (successor.left !== null) {
      successorParent = successor;
      successor = successor.left;
    }
    current.data = successor.data;
    if (successorParent === current) {
      successorParent.right = successor.right;
    } else {
      successorParent.left = successor.right;
    }
  }
}
