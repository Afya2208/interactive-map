'use client'
import styles from '@/app/floor-styles.module.css'
import Room from './room'

export default function ThirdFloor({onRoomClick, passedRooms}) {
    let handleRoomClick = (word, desc, roomName) => {
        onRoomClick(word, desc, roomName);
    }
    return (
        <div className={`${styles.thirdFloor} ${styles.floorDiv}`}>
            <Room passedRooms={passedRooms} onRoomClick={handleRoomClick} word={"Слово1"} roomName={"31"} desc={"Описание1"}
                  color={"red"} width={'75%'} height={'90%'}>31</Room>
            <Room passedRooms={passedRooms} onRoomClick={handleRoomClick} word={"Слово2"} roomName={"32"} desc={"Описание2"}
                  color={"yellow"} width={'75%'} height={'90%'}>32</Room>
            <Room passedRooms={passedRooms} onRoomClick={handleRoomClick} word={"Слово3"} roomName={"33"} desc={"Описание3"}
                  color={"pink"} width={'75%'} height={'90%'}>33</Room>
            <Room passedRooms={passedRooms} onRoomClick={handleRoomClick} word={"Слово4"} roomName={"34"} desc={"Описание4"}
                  color={"purple"} width={'75%'} height={'90%'}>34</Room>
        </div>
    )
}