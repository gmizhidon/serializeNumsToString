export const MAX = 300;
export const MIN = 1;
export const NUMBER_OF_RESERVED_CHARS = 3;

// для кодирования используем только ASCII символы с 32 по 127 включительно
// 32 - 34 символя резервируются для кодирования старшего разряда (0-3)
// 35 - 127 символы используются для кодирования младшего разряда (0-92)
// коэффициент сжатия будет почти всегда меньше 0.5, кроме случаев массивов из однозначных чисел, массивов из трехзначных чисел
// для массивов из однозначных чисел, массивов из трехзначных чисел коэффициент сжатия будет стремиться к 0.5 при росте количества элементов
export function serialize(nums: number[]): string {
    let result = '';

    nums.forEach(num => {
        if (num < MIN || num > MAX || !Number.isInteger(num)) {
            throw new Error(`All numbers must be integers between ${MIN} and ${MAX}`);
        }
        const shiftedNum = num - MIN;
        const remainder = shiftedNum % (96 - NUMBER_OF_RESERVED_CHARS);
        const quotient = Math.floor(shiftedNum / (96 - NUMBER_OF_RESERVED_CHARS));

        if (quotient > NUMBER_OF_RESERVED_CHARS) {
            throw new Error('invalid number of reserved chars');
        }

        if (quotient > 0) {
            result += String.fromCharCode(quotient + 31);
        }
        result += String.fromCharCode(remainder + 32 + NUMBER_OF_RESERVED_CHARS);
    })

    return result;
}

export function deserialize(str: string): number[] {
    const nums: number[] = [];
    let acc = 0
    for (let i = 0; i < str.length; i++) {
        const charCode = str.charCodeAt(i);
        if (charCode < 32 || charCode > 127) {
            throw new Error('Invalid serialized string');
        }

        if (charCode >= 32 && charCode <= 31 + NUMBER_OF_RESERVED_CHARS) {
            acc = (charCode - 31) * (96 - NUMBER_OF_RESERVED_CHARS); 
        } else {
            nums.push(acc + (charCode - 32 - NUMBER_OF_RESERVED_CHARS) + MIN);
            acc = 0;
        }
    }
    return nums;
}

// console.log(serialize([1, 2, 3, 4, 5])); // $%&'(
// console.log(deserialize('$%&\'(')); // [1, 2, 3, 4, 5]
