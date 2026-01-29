import { deserialize, MAX, MIN, serialize } from '.'

const positiveCases: Array<{
    getDescription: (nums?: number[]) => string
    nums: number[]
    compression: number
}> = [
    {
        getDescription: (nums) => `serialize and deserialize for [${nums?.join(', ')}]`,
        nums: [1],
        compression: 1, // на массиве из 1-го однозначного числа коэффициент сжатия будет равен 1
    },
    {
        getDescription: (nums) => `serialize and deserialize for [${nums?.join(', ')}]`,
        nums: [10],
        compression: 0.5,
    },
    {
        getDescription: (nums) => `serialize and deserialize for [${nums?.join(', ')}]`,
        nums: [100],
        compression: 0.67,  // на массиве из 1-го трёхзначного числа коэффициент сжатия будет равен 2/3
    },
    {
        getDescription: (nums) => `serialize and deserialize for [${nums?.join(', ')}]`,
        nums: [1, 2, 3, 4, 5],
        compression: 0.6, // на массиве из однозначных чисел коэффициент сжатия будет стремиться к 0.5 при росте количества элементов
    },
    {
        getDescription: (nums) => `serialize and deserialize for [${nums?.join(', ')}]`,
        nums: [10, 20, 30, 40, 50],
        compression: 0.5,
    },
    {
        getDescription: (nums) => `serialize and deserialize for [${nums?.join(', ')}]`,
        nums: [100, 150, 200, 250, 300],
        compression: 0.6, // на массиве из трехзначных чисел коэффициент сжатия будет стремиться к 0.5 при росте количества элементов
    },
    {
        getDescription: () => `serialize and deserialize for array of 50 random numbers`,
        nums: Array.from({ length: 50 }, () => getRandomInt(MIN, MAX)),
        compression: 0.51,
    },
    {
        getDescription: () => `serialize and deserialize for array of 100 random numbers`,
        nums: Array.from({ length: 100 }, () => getRandomInt(MIN, MAX)),
        compression: 0.51,
    },
    {
        getDescription: () => `serialize and deserialize for array of 500 random numbers`,
        nums: Array.from({ length: 500 }, () => getRandomInt(MIN, MAX)),
        compression: 0.51,
    },
    {
        getDescription: () => `serialize and deserialize for array of 1000 random numbers`,
        nums: Array.from({ length: 1000 }, () => getRandomInt(MIN, MAX)),
        compression: 0.51,
    },
    {
        getDescription: () => `serialize and deserialize for array of 100 random 1-digit numbers`,
        nums: Array.from({ length: 100 }, () => getRandomInt(MIN, 9)),
        compression: 0.51,
    },
    {
        getDescription: () => `serialize and deserialize for array of 100 random 2-digit numbers`,
        nums: Array.from({ length: 100 }, () => getRandomInt(10, 99)),
        compression: 0.5,
    },
    {
        getDescription: () => `serialize and deserialize for array of 100 random 3-digit numbers`,
        nums: Array.from({ length: 100 }, () => getRandomInt(100, MAX)),
        compression: 0.51,
    },
    {
        getDescription: () => `serialize and deserialize for array of 900 numbers, each number appears 3 times`,
        nums: Array.from({ length: 900 }, (_, i) => Math.floor(i / 3) + 1),
        compression: 0.51,
    },
];

positiveCases.forEach(({ getDescription, nums, compression }) => {
    describe(getDescription(nums), () =>{
        testSerialize(nums, compression);
    });
});

const negativeCases: Array<{
    getDescription: (nums?: number[]) => string
    nums: number[]
    errorMessage: string
}> = [
    {
        getDescription: (nums) => `throw error for [${nums?.join(', ')}]`,
        nums: [1, MAX + 1],
        errorMessage: `All numbers must be integers between ${MIN} and ${MAX}`,
    },
     {
        getDescription: (nums) => `throw error for [${nums?.join(', ')}]`,
        nums: [1, MIN - 1],
        errorMessage: `All numbers must be integers between ${MIN} and ${MAX}`,
    },
];

negativeCases.forEach(({ getDescription, nums, errorMessage }) => {
    describe(getDescription(nums), () =>{
        testSerializeThrow(nums, errorMessage);
    });
});

function testSerialize(nums: number[], compression: number = 0.5) {
    const serialized = serialize(nums);
    test(`serialize return string value = ${serialized}`, () =>{
        expect(typeof serialized).toBe('string');
    });

    const deserialized = deserialize(serialized);
    test('deserialize return same nums', () =>{
        expect(deserialized).toEqual(nums);
    });

    const serializedCompression = serialized.length / nums.join(',').length;
    test(`serialized compression ratio(${serializedCompression.toFixed(2)}) is less than ${compression}`, () =>{
        expect(serializedCompression).toBeLessThanOrEqual(compression);
    });
}

function testSerializeThrow(nums: number[], errorMessage: string) {
    test(`serialize throw error: ${errorMessage}`, () =>{
        expect(() => serialize(nums)).toThrow(errorMessage);
    });
}

function getRandomInt(min: number, max: number): number {
    min = Math.ceil(min);
    max = Math.floor(max);
    return Math.floor(Math.random() * (max - min + 1)) + min;
}
 