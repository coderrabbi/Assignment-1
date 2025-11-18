const formatValue = (value: string | number | boolean) => {
  if (typeof value === "string") {
    return value.toUpperCase();
  } else if (typeof value === "number") {
    return value * 10;
  } else if (typeof value === "boolean") {
    return !value;
  }
};

const getLength = <T>(value: T) => {
  if (typeof value === "string") {
    return value.length;
  } else if (Array.isArray(value)) {
    return value.length;
  }
};

class Person {
  name: string;
  age: number;
  constructor(name: string, age: number) {
    this.name = name;
    this.age = age;
  }
  getDetails(): string {
    return `'Name: ${this.name}, Age: ${this.age}'`;
  }
}

type Books = {
  title: string;
  rating: number;
};

const filterByRating = (books: Books[]): Books[] => {
  return books.filter((book) => book.rating >= 4);
};

type User = {
  id: number;
  name: string;
  email: string;
  isActive: boolean;
};
const filterActiveUsers = (users: User[]): User[] => {
  return users.filter((user) => user.isActive === true);
};

interface Book {
  title: string;
  author: string;
  publishedYear: number;
  isAvailable: boolean;
}

const printBookDetails = (myBook: Book) => {
  return `Title: ${myBook.title}, Author: ${myBook.author}, Published: ${
    myBook.publishedYear
  }, Available: ${myBook.isAvailable ? "Yes" : "No"}`;
};


const getUniqueValues = (
  arr1: (number | string)[],
  arr2: (number | string)[]
) => {
  const allArr: (number | string)[] = [];
  const finalArr: (number | string)[] = [];

  for (let i = 0; i < arr1.length; i++) {
    allArr[allArr.length] = arr1[i];
  }
  for (let i = 0; i < arr2.length; i++) {
    allArr[allArr.length] = arr2[i];
  }

  for (let i = 0; i < allArr.length; i++) {
    let isDuplicate = false;
    for (let d = 0; d < finalArr.length; d++) {
      if (allArr[i] === finalArr[d]) {
        isDuplicate = true;
        break;
      }
    }
    if (!isDuplicate) {
      finalArr[finalArr.length] = allArr[i];
    }
  }

  return finalArr;
};


type Products = {
  name: string;
  price: number;
  quantity: number;
  discount?: number;
};

const calculateTotalPrice = (products: Products[]): number => {
  return products.reduce((total, item) => {
    return (
      total +
      item.price * item.quantity -
      (item.discount ? (item.price * item.quantity * item.discount) / 100 : 0)
    );
  }, 0);
};
